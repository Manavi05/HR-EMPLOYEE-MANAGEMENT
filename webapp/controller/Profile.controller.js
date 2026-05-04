sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, MessageToast, Fragment) {
    "use strict";

    return Controller.extend("com.hr.portal.controller.Profile", {
        
        onInit: function () {
            // Main Profile Data
            var oProfileData = {
                Personal: {
                    FullName: "Riya Kedar",
                    Email: "riya.kedar@company.com",
                    Position: "AWS Cloud Architect",
                    Department: "Engineering",
                    Photo: "https://randomuser.me/api/portraits/women/12.jpg",
                    JoinDate: "March 15, 2026"
                },
                AccountStatus: {
                    Text: "On Leave", // Try changing this to "Active"
                    State: "Warning"  // Try changing this to "Success"
                },
                Stats: {
                    TotalLeaves: 12,
                    Approved: 8,
                    Pending: 3,
                    Rejected: 1,
                    PerformanceRatings: 5
                }
            };
            this.getView().setModel(new JSONModel(oProfileData));

            // View mode model (Read vs Edit)
            this.getView().setModel(new JSONModel({
                editMode: false,
                readMode: true
            }), "viewMode");
        },

        // Logic for clicking the Library Profile Card
        onCardPress: function (oEvent) {
            var oCard = oEvent.getSource();
            var oView = this.getView();

            if (!this._pPopover) {
                this._pPopover = Fragment.load({
                    id: oView.getId(),
                    name: "com.hr.portal.view.fragments.ProfilePopover",
                    controller: this
                }).then(function (oPopover) {
                    oView.addDependent(oPopover);
                    return oPopover;
                });
            }

            this._pPopover.then(function (oPopover) {
                oPopover.openBy(oCard);
            });
        },

        onEditPress: function () {
            this.getView().getModel("viewMode").setData({
                editMode: true,
                readMode: false
            });
        },

        onSavePress: function () {
            this.getView().getModel("viewMode").setData({
                editMode: false,
                readMode: true
            });
            MessageToast.show("Profile successfully updated.");
        }
    });
});