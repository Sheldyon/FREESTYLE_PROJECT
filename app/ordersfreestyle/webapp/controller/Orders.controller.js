sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Item",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], (Controller, Item, Filter, FilterOperator) => {
    "use strict";

    return Controller.extend("company.sales.ordersfreestyle.controller.Orders", {

        onInit: function () {
            this.byId("statusSelect").bindItems({
                path: "/Statuses",
                template: new Item({
                    key: "{code}",
                    text: "{name}"
                })
            });

        },


        onSearch: function () {
            let aFilters = [];
            let number = this.byId("numberInput").getValue();
            if (number) {
                aFilters.push(
                    new Filter(
                        "number",
                        FilterOperator.Contains,
                        number
                    )
                );
            }


            let currency = this.byId("currencyInput").getValue();
            if (currency) {
                aFilters.push(
                    new Filter(
                        "currency",
                        FilterOperator.EQ,
                        currency
                    )
                );
            }


            let status = this.byId("statusSelect").getSelectedKey();
            if (status) {
                aFilters.push(
                    new Filter(
                        "status_code",
                        FilterOperator.EQ,
                        status
                    )
                );
            }


            let customer = this.byId("customerInput").getValue();
            if (customer) {
                aFilters.push(
                    new Filter(
                        "customer/firstName",
                        FilterOperator.Contains,
                        customer
                    )
                );
            }


            let totalAmount = this.byId("totalAmountInput").getValue();
            if (totalAmount) {
                aFilters.push(
                    new Filter(
                        "totalAmount",
                        FilterOperator.EQ,
                        totalAmount
                    )
                );
            }


            let requestedDate = this.byId("requestedDeliveryDateInput").getValue();
            if (requestedDate) {
                aFilters.push(
                    new Filter(
                        "requestedDeliveryDate",
                        FilterOperator.EQ,
                        requestedDate
                    )
                );
            }


            let deliveryDate = this.byId("deliveryDateInput").getValue();
            if (deliveryDate) {
                aFilters.push(
                    new Filter(
                        "deliveryDate",
                        FilterOperator.EQ,
                        deliveryDate
                    )
                );
            }


            let shippingAddress = this.byId("shippingAddressInput").getValue();
            if (shippingAddress) {
                aFilters.push(
                    new Filter(
                        "shippingAddress",
                        FilterOperator.Contains,
                        shippingAddress
                    )
                );
            }

            this.byId("ordersTable")
                .getBinding("items")
                .filter(aFilters);

        }

    });
});