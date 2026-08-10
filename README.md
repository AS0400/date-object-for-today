In the first method we have to use the toISOString method.
this method converts the current date object into a standard ISO formatted string.
firstly we have to create a date object using the new date constructor.
in the next step we will use the toISOString method to convert the date into an ISO string.
the ISO string follows the format YYYY-MM-DDTHH.
after that we will use the slice method to extract the year, month and day separately from the ISO string.
the first four characters represent the year, characters at positions 5 and 6 represent the month, and characters at positions 8 and 9 represent the day.
finally we will print the year, month and day separately.
the time complexity is o(1) because a fixed number of operations are performed.

In the second method we have to use the toLocaleDateString method.
this method formats a date object according to a specific locale.
firstly we have to create a date object using the new date constructor.
then we will use toLocaleDateString with the en-GB locale.
after that we will provide options for the year, month and day.
we will use year:"numeric", month:"2-digit" and day:"2-digit" to format the date.
the en-GB locale produces the date in day, month and year order.
finally we will print the formatted date.
the time complexity is o(1) because a fixed number of operations are performed.

In the third method we have to use the custom date getter methods.
these are built in JavaScript methods used to directly extract individual parts of a date object.
firstly we have to create a date object using the new date constructor.
then we will use the getFullYear method to get the current year.
after that we will use the getMonth method to get the current month.
because getMonth is zero-based, we will add 1 to get the normal month number.
then we will use the getDate method to get the current day of the month.
finally we will print the year, month and day separately.
the time complexity is o(1) because a fixed number of operations are performed.
