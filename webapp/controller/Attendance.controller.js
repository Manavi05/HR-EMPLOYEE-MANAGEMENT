sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/m/MessageToast"
], function (Controller, JSONModel, Filter, FilterOperator, MessageToast) {
    "use strict";

    return Controller.extend("com.hr.portal.controller.Attendance", {
        
        onInit: function () {
            var oViewModel = new JSONModel({
                Total: 0,
                OnTime: 0,
                Late: 0,
                Absent: 0
            });
            this.getView().setModel(oViewModel, "viewMode");

            var oModel = this.getOwnerComponent().getModel("HRModel");
            // Ensure statistics update when data is loaded
            oModel.attachRequestCompleted(function() {
                this._updateStatistics();
            }.bind(this));
        },

        formatTime: function(oTime) {
            if (!oTime) return "";
            
            // Handle OData V2 Edm.Time objects {ms: 36000000, __edmType: "Edm.Time"}
            if (typeof oTime === "object" && oTime.ms !== undefined) {
                var totalSeconds = Math.floor(oTime.ms / 1000);
                var hours = Math.floor(totalSeconds / 3600);
                var minutes = Math.floor((totalSeconds % 3600) / 60);
                var seconds = totalSeconds % 60;

                return [hours, minutes, seconds].map(v => v < 10 ? "0" + v : v).join(":");
            }
            return oTime;
        },

        formatStatusState: function (sStatus) {
            if (!sStatus) return "None";
            switch (sStatus) {
                case "On Time":
                case "Present": return "Success";
                case "Late": return "Warning";
                case "Absent": return "Error";
                default: return "None";
            }
        },

        _updateStatistics: function() {
            var oTable = this.byId("attendanceTable");
            var aItems = oTable.getBinding("items").getContexts();
            var aData = aItems.map(oContext => oContext.getObject());

            var oViewModel = this.getView().getModel("viewMode");
            oViewModel.setProperty("/Total", aData.length);
            oViewModel.setProperty("/OnTime", aData.filter(i => i.Status === "On Time" || i.Status === "Present").length);
            oViewModel.setProperty("/Late", aData.filter(i => i.Status === "Late").length);
            oViewModel.setProperty("/Absent", aData.filter(i => i.Status === "Absent").length);
        },

        onRefresh: function () {
            this.byId("attendanceTable").getBinding("items").refresh();
        },

        onSearch: function (oEvent) {
            var sQuery = oEvent.getParameter("query");
            var aFilters = [];
            if (sQuery) {
                // Ensure 'EmployeeID' matches the property name in your service metadata
                aFilters.push(new Filter("EmployeeID", FilterOperator.Contains, sQuery));
            }
            this.byId("attendanceTable").getBinding("items").filter(aFilters);
        },

        onGenerateReport: function () {
            var oTable = this.byId("attendanceTable");
            var aContexts = oTable.getBinding("items").getContexts();
            
            if (aContexts.length === 0) {
                MessageToast.show("No data available to generate report");
                return;
            }

            var sReport = "ATTENDANCE REPORT - " + new Date().toLocaleDateString() + "\n\n";
            sReport += "Emp ID | Status | Check In\n";
            sReport += "--------------------------\n";
            
            var that = this;
            aContexts.forEach(function(oContext) {
                var item = oContext.getObject();
                sReport += (item.EmployeeID || "N/A") + " | " + 
                           (item.Status || "N/A") + " | " + 
                           that.formatTime(item.CheckInTime) + "\n";
            });

            var element = document.createElement('a');
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(sReport));
            element.setAttribute('download', 'Attendance_Report.txt');
            element.style.display = 'none';
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);

            MessageToast.show("Report Generated Successfully");
        }
    });
});