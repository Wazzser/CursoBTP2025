sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast",
  "ns/sapui5/model/Models",
  "sap/ui/model/resource/ResourceModel"
],
  /**
   * 
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   * @param {typeof sap.m.MessageToast} MessageToast
   * @param {typeof sap.ui.model.resource.ResourceModel} ResourceModel
   */
  function (Controller, MessageToast, Models, ResourceModel) {
      "use strict";
      return Controller.extend("ns.sapui5.controller.App", {
          onInit: function () {
                  
//            Establecemos el modelo de datos en la vista (this)
            this.getView().setModel(Models.createRecipient());
//            Establecemos el modelo 118n en la vista
            var i18nModel = new ResourceModel({ bundleName: "ns.sapui5.i18n.i18n"});
            this.getView().setModel(i18nModel,"i18n")
          },
          onShowHello: function () {
//              Obtener el texto del modelo i18n
              var oBundle = this.getView().getModel("i18n").getResourceBundle();
//              Obtener la propiedad recipient 
              var sRecipient = this.getView().getModel().getProperty("/recipient/name");
              var sMsg = oBundle.getText("holaMsg", [sRecipient]);
              MessageToast.show(sMsg, {
                  duration: 3000,
                  width: "15em",
                  my: "CenterCenter",
                  at: "CenterCenter",
                  of: window,
                  offset: "4 4",
                  collision: "fit fit",
                  onClose: null,
                  autoClose: true,
                  animationTimingFunction: "ease",
                  animationDuration: 1000,
                  closeOnBrowserNavigation: true
              });
          }
      });
  });

