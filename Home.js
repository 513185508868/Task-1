import React from "react";
import truffle from "../assets/Truffle-Risotto.jpg";
import salmon from "../assets/Grilled Salmon.jpg";
import beef from "../assets/Beef.jpg";
import lobster from "../assets/lobster.jpg";
import duck from "../assets/duck.jpg";
import chocolate from "../assets/chocolate.jpg";
import interior from "../assets/interior.jpg";
import design from "../assets/design.jpg";
import "./Home.css";

function Home() {
  return React.createElement(
    "div",
    null,

    
    React.createElement(
      "nav",
      { className: "navbar" },
      React.createElement("h2", null, "Bistro Elegance"),
      React.createElement(
        "ul",
        null,
        React.createElement("li", { className: "active" }, "Home"),
        React.createElement("li", null, "Menu"),
        React.createElement("li", null, "Reservations"),
        React.createElement("li", null, "Contact")
      )
    ),

    
    React.createElement(
      "section",
      {
        className: "hero",
        style: { backgroundImage: `url(${design})` },
      },
      React.createElement("h1", null, "Welcome to Bistro Elegance"),
      React.createElement("button", null, "Reserve Your Table")
    ),

    
    React.createElement(
      "section",
      { className: "menu" },
      React.createElement("h2", null, "Our Signature Menu"),
      React.createElement(
        "div",
        { className: "menu-grid" },
        card(truffle, "Truffle Risotto", "Creamy arborio rice with black truffle, parmesan and herbs", "$32"),
        card(salmon, "Grilled Salmon", "Atlantic salmon with lemon butter sauce and seasonal vegetables", "$28"),
        card(beef, "Beef Wellington", "Premium beef tenderloin wrapped in puff pastry", "$45"),
        card(lobster, "Lobster Thermidor", "Fresh lobster in cognac cream sauce with gruyere cheese", "$52"),
        card(duck, "Duck Confit", "Slow-cooked duck leg with garlic potatoes and cherry reduction", "$38"),
        card(chocolate, "Chocolate Soufflé", "Warm chocolate soufflé with vanilla ice cream", "$16")
      )
    ),

    
    React.createElement(
      "section",
      { className: "reservation" },

      React.createElement(
        "div",
        { className: "reservation-box" },

        
        React.createElement(
          "form",
          { className: "reserve-form" },

          React.createElement("h2", null, "Make a Reservation"),

          row(
            field("Full Name", "text"),
            field("Email", "email")
          ),
          row(
            field("Phone Number", "text"),
            field("Date", "date")
          ),
          row(
            field("Time", "text"),
            field("Number of Guests", "number")
          ),

          React.createElement(
            "div",
            { className: "field" },
            React.createElement("label", null, "Special Requests"),
            React.createElement("textarea", null)
          ),

          React.createElement("button", { type: "button" }, "Reserve Table")
        ),

        
        React.createElement("img", {
          src: interior,
          className: "reservation-img",
        })
      )
    ),

    
    React.createElement(
      "footer",
      { className: "footer" },

      React.createElement(
        "div",
        { className: "footer-grid" },

        React.createElement(
          "div",
          null,
          React.createElement("h4", null, "Contact Us"),
          React.createElement("p", null, "123 Culinary Street"),
          React.createElement("p", null, "Gourmet District, GD 12345"),
          React.createElement("p", null, "Phone: (555) 123-4567"),
          React.createElement("p", null, "Email: info@bistroelegance.com")
        ),

        React.createElement(
          "div",
          null,
          React.createElement("h4", null, "Opening Hours"),
          React.createElement("p", null, "Mon - Thu: 5:00 PM - 10:00 PM"),
          React.createElement("p", null, "Fri - Sat: 5:00 PM - 11:00 PM"),
          React.createElement("p", null, "Sunday: 5:00 PM - 9:00 PM"),
          React.createElement("p", null, "Closed on major holidays")
        ),

        React.createElement(
          "div",
          null,
          React.createElement("h4", null, "Follow Us"),
          React.createElement("p", null, "Facebook"),
          React.createElement("p", null, "Instagram"),
          React.createElement("p", null, "Twitter"),
          React.createElement("p", null, "LinkedIn")
        )
      ),

      React.createElement(
        "div",
        { className: "footer-bottom" },
        "© 2026 Bistro Elegance. All rights reserved."
      )
    )
  );
}


function card(img, title, desc, price) {
  return React.createElement(
    "div",
    { className: "menu-card" },

    React.createElement(
      "div",
      { className: "img-box" },
      React.createElement("img", { src: img })
    ),

    React.createElement("h3", null, title),
    React.createElement("p", { className: "desc" }, desc),
    React.createElement("p", { className: "price" }, price),
    React.createElement("button", { className: "view-btn" }, "View Ingredients")
  );
}

function row(left, right) {
  return React.createElement(
    "div",
    { className: "form-row" },
    left,
    right
  );
}

function field(labelText, type) {
  return React.createElement(
    "div",
    { className: "field" },
    React.createElement("label", null, labelText),
    React.createElement("input", { type: type })
  );
}

export default Home;
