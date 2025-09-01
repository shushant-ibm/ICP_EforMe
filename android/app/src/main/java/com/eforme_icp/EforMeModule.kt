package com.eforme_icp

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.msil.eforme_sdk.EforMeSdk

class EforMeModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = "EforMeModule"

    @ReactMethod
    fun launchEForme() {
        EforMeSdk.launchEforMe(reactContext)
    }
}