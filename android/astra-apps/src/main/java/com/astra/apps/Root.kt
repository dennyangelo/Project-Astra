package com.astra.apps

import java.io.BufferedReader
import java.io.InputStreamReader
import java.io.OutputStreamWriter

/**
 * One root shell for the whole app, kept open: the measuring asks it something every few
 * seconds, and a new `su` each time would cost more than what it measures. Magisk asks once
 * whether Astra Apps may have root.
 */
object Root {
    private var process: Process? = null
    private var input: OutputStreamWriter? = null
    private var output: BufferedReader? = null
    private var counter = 0

    /** Root is there and was granted. */
    fun available(): Boolean = run("id")?.contains("uid=0") == true

    /** Runs [command] as root and returns what it printed (stdout and stderr), or null without root. */
    @Synchronized
    fun run(command: String): String? {
        repeat(2) {
            val result = runCatching { runOnce(command) }.getOrNull()
            if (result != null) return result
            close() // the shell died (or was never there): one fresh try
        }
        return null
    }

    private fun runOnce(command: String): String? {
        if (process == null) {
            val p = ProcessBuilder("su").redirectErrorStream(true).start()
            process = p
            input = OutputStreamWriter(p.outputStream)
            output = BufferedReader(InputStreamReader(p.inputStream))
        }
        val marker = "__astra_apps_end_${++counter}__"
        val w = input ?: return null
        w.write("$command 2>&1\necho $marker\n")
        w.flush()
        val r = output ?: return null
        val out = StringBuilder()
        while (true) {
            val line = r.readLine() ?: return null
            if (line == marker) break
            out.append(line).append('\n')
        }
        return out.toString()
    }

    @Synchronized
    fun close() {
        runCatching { input?.close() }
        runCatching { process?.destroy() }
        process = null
        input = null
        output = null
    }
}
