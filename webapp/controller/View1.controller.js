sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("exercise1.controller.View1", {
        onInit() {
        },
        onClear(){
            var oView = this.getView();
              oView.byId("input1").setValue("");
              oView.byId("input2").setValue("");
              oView.byId("input3").setValue("");
              oView.byId("input4").setValue("");
              oView.byId("input5").setValue("");
              oView.byId("box1").setValue("");
          }
    });
});