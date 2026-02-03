/*global QUnit*/

sap.ui.define([
	"ns/material/controller/matTab.controller"
], function (Controller) {
	"use strict";

	QUnit.module("matTab Controller");

	QUnit.test("I should test the matTab controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
