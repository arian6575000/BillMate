package expo.modules.btprinter

import android.annotation.SuppressLint
import android.bluetooth.BluetoothManager
import android.content.Context
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.util.UUID

// ESC/POS thermal printing over classic Bluetooth (serial port profile). The printer must already be paired in Android settings.
class BtPrinterModule : Module() {
  private val sppUuid = UUID.fromString("00001101-0000-1000-8000-00805F9B34FB")

  private fun adapter() =
    (appContext.reactContext?.getSystemService(Context.BLUETOOTH_SERVICE) as? BluetoothManager)?.adapter
      ?: throw IllegalStateException("Bluetooth is not available on this device")

  @SuppressLint("MissingPermission")
  override fun definition() = ModuleDefinition {
    Name("BtPrinter")

    AsyncFunction("paired") {
      adapter().bondedDevices.map { mapOf("name" to (it.name ?: it.address), "address" to it.address) }
    }

    AsyncFunction("print") { address: String, text: String ->
      val bt = adapter()
      check(bt.isEnabled) { "Turn on Bluetooth first" }
      bt.getRemoteDevice(address).createRfcommSocketToServiceRecord(sppUuid).use { socket ->
        socket.connect()
        val out = socket.outputStream
        out.write(byteArrayOf(0x1B, 0x40)) // initialise
        out.write(text.toByteArray(Charsets.US_ASCII))
        out.write(byteArrayOf(0x1D, 0x56, 0x42, 0x00)) // feed and cut (ignored by printers without a cutter)
        out.flush()
        Thread.sleep(600) // let the printer drain before the socket closes
      }
    }
  }
}
