
// Function to print the Fibonacci series up to the given number of terms

function fibonacci(number: number) {

   let firstValue = 0; // Initialize the first Fibonacci number


   let secondValue = 1;// Initialize the second Fibonacci number


   let nextValue;// Variable to store the next Fibonacci number

      console.log(`Fibonacci series of ${number } `);

   for (let i = 0; i < number; i++) // Loop to print the Fibonacci series

   {

      console.log(` ${firstValue}`);

      nextValue = firstValue + secondValue;
      // Update the first and second values for the next iteration

      firstValue = secondValue;
      secondValue = nextValue;

   }
         console.log(`Fibonacci  of ${number } is ${firstValue}`);


}


fibonacci(10);