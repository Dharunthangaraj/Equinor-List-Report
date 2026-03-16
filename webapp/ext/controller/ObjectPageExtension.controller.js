sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/base/Log"
], function (Controller, Log) {
  "use strict";

  return Controller.extend("com.listreport.product.ext.controller.ObjectPageExtension", {
    onInit: function () {
      Log.info("Custom Object Page Extension initialized");
    },
    onAfterRendering: function () {
      Log.info("Custom Object Page Section rendered");
    }
  });
});