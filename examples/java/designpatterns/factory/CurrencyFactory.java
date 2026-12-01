package com.revature.designpatterns.factory;

public class CurrencyFactory {

	public static Currency createCurrency(String country) {

        return switch (country) {
            case "USA" -> new USDollar();
            case "Germany", "France", "Italy" -> new Euro();
            case "China" -> new Yuan();
            default -> new Bitcoin();
        };
	}
}
