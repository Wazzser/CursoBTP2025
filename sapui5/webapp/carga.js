sap.ui.define([
//    "sap/m/Text" @param {typeof sap.m.Text} Text 
      "sap/ui/core/mvc/XMLView" // @param {typeof sap.ui.core.mvc.XMLView} XMLView

], 
/**
 * 
 * @param {typeof sap.ui.core.mvc.XMLView} XMLView
 */

function (XMLView) {
    "use strict";
    XMLView.create({
        viewName: "ns.sapui5.view.App"
    }).then(function (oView) {
        oView.placeAt("content");
    })
}



//function (Text) {
//    new Text({ 
//        text: "Hola Mi Mundo" 
//    }).placeAt("content")
//}

//function name(params) { alert("se cargo el Bootstrapping") }

);
    