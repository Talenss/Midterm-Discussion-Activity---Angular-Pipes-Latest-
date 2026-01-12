import { CurrencyPipe, DatePipe, DecimalPipe, JsonPipe, LowerCasePipe, PercentPipe, SlicePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { SelectorContext } from '@angular/compiler';
import { Component } from '@angular/core';



@Component({
  // This is the HTML tag name used to show this component
  selector: 'app-pipes-demo',

  // These are built-in Angular pipes used in the template
  imports: [
    DatePipe,        // Used to format dates
    UpperCasePipe,   // Converts text to uppercase
    LowerCasePipe,   // Converts text to lowercase
    CurrencyPipe,    // Formats numbers as currency
    SlicePipe,       // Cuts a portion of an array or string
    DecimalPipe,      // Formats numbers with decimal places
    PercentPipe,     // formats numbers as percentage
    TitleCasePipe,   // capitalizes first letter of each word
    JsonPipe         // converts object to JSON format
  ],

  // Path to the HTML file for this component
  templateUrl: './pipes-demo.html',

  // Path to the CSS file for this component
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {

  // Stores the current date and time
  presentDate = new Date();

  // Stores a name string used with uppercase/lowercase pipes
  name = "isaiah talens";
  object = "chair"
  verb = " run"

  // Stores a number used with the currency pipe
  price: number = 20000;

  // Array of fruits used with the slice pipe
  Fruits = ["Apple", "Orange", "Grapes", "Mango", "Kiwi", "Pomegranate"];

  // Decimal number used with the number (decimal) pipe
  decimalNum1: number = 8.7589623;

  // used for percent pipe
  decimalNum2: number = 0.75;
  decimalNum3: number = 0.05;

  // Object used for JSON pipe
  user = {
    id: 1,
    role: 'Admin',
    active: true
  };
}
