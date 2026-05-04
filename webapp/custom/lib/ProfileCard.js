sap.ui.define([
    "sap/ui/core/Control",
    "sap/m/Avatar",
    "sap/m/Title",
    "sap/m/Text",
    "sap/m/VBox"
], function (Control, Avatar, Title, Text, VBox) {
    "use strict";
    return Control.extend("com.hr.portal.custom.lib.ProfileCard", {
        metadata: {
            properties: {
                name: { type: "string", defaultValue: "" },
                email: { type: "string", defaultValue: "" },
                role: { type: "string", defaultValue: "" },
                imageSrc: { type: "string", defaultValue: "" }
            },
            events: {
                "press": {} 
            }
        },

        // This makes the card clickable
        onclick: function () {
            this.firePress();
        },

        renderer: function (oRm, oControl) {
            oRm.write("<div");
            oRm.writeControlData(oControl);
            oRm.addClass("customProfileCard"); // Add CSS for hover effects
            oRm.writeClasses();
            oRm.write(">");

            // Render Avatar
            oRm.renderControl(new Avatar({
                src: oControl.getImageSrc(),
                displaySize: "XL",
                class: "sapUiSmallMarginBottom"
            }));

            // Render Name
            oRm.renderControl(new Title({
                text: oControl.getName(),
                level: "H2"
            }));

            // Render Email
            oRm.renderControl(new Text({
                text: oControl.getEmail(),
                class: "sapUiTinyMarginTop"
            }));

            oRm.write("</div>");
        }
    });
});