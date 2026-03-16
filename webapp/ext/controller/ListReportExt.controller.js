sap.ui.define([
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator"
], function (Filter, FilterOperator) {
  "use strict";

  return {
    onSupplierFilterChange: function () {
      var oLR = this.byId("listReport");
      if (oLR && oLR.rebindTable) {
        oLR.rebindTable();
      }
    },
    onInitSmartFilterBarExtension: function (oEvent) {

  var oSFB = oEvent.getSource();

  setTimeout(function () {
    if (oSFB && oSFB.search) {
      oSFB.search();
    }
  }, 0);
},

   onBeforeRebindTableExtension: function (oEvent) {
  var oBindingParams = oEvent.getParameter("bindingParams");
  var oSmartTable = oEvent.getSource();
  var oSmartFilterBar = this.byId(oSmartTable.getSmartFilterId());
  if (!oSmartFilterBar) { return; }

  var oCtrl = oSmartFilterBar.getControlByKey("supplierFilter");
  var oCombo = oCtrl && oCtrl.isA && oCtrl.isA("sap.m.ComboBox")
    ? oCtrl
    : (oCtrl && oCtrl.getItems ? oCtrl.getItems().find(function (c) { return c && c.isA && c.isA("sap.m.ComboBox"); }) : null);

  if (!oCombo) { return; } 

  var sSupplierID = oCombo.getSelectedKey(); // "" = (All)

  oBindingParams.filters = (oBindingParams.filters || []).filter(function (f) {
    return f.sPath !== "SupplierID";
  });

  if (sSupplierID !== "") {
    oBindingParams.filters.push(
      new sap.ui.model.Filter("SupplierID", sap.ui.model.FilterOperator.EQ, Number(sSupplierID))
    );
  }
},

    getCustomAppStateDataExtension: function (oCustomData) {
      if (!oCustomData) { return; }
      var oCtrl = sap.ui.getCore().byId("SupplierComboBox");
      if (oCtrl) {
        oCustomData.SupplierID = oCtrl.getSelectedKey();
      }
    },

    restoreCustomAppStateDataExtension: function (oCustomData) {
      if (oCustomData && oCustomData.SupplierID) {
        var oCtrl = sap.ui.getCore().byId("SupplierComboBox");
        if (oCtrl) {
          oCtrl.setSelectedKey(oCustomData.SupplierID);
        }
      }
    }
  };
});