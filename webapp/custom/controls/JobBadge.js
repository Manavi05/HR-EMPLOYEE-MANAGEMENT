sap.ui.define([
    "sap/ui/core/Control"
], function (Control) {
    "use strict";

    return Control.extend("com.hr.portal.custom.controls.JobBadge", {
        metadata: {
            properties: {
                text: { type: "string", defaultValue: "" },
                state: { type: "string", defaultValue: "Success" } 
            }
        },

        renderer: function (oRm, oControl) {
            oRm.write("<div"); 
            oRm.writeControlData(oControl);
            oRm.addClass("hrJobBadge");
            oRm.addClass("hrState" + oControl.getState()); // Results in hrStateSuccess
            oRm.writeClasses();
            oRm.write(">");
            
            oRm.writeEscaped(oControl.getText()); // This renders "Active"
            
            oRm.write("</div>");
        }
    });
});