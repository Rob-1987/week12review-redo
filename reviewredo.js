//Function 1

// This is a function that is telling you what days you are allowed to watch tv.
function canWatchTv(isHoliday, isWeekday) {// This line starts with the function name canWatchTv which is a boolan with two parameters named isHoliday and isWeekDay.

  if (isHoliday===true || isWeekday===false) {// If it's a holiday OR not a weekday, return true (you can watch TV
    return true; // This line is returning true You’re allowed to watch TV
  } else{ //This line is saying that or else if the line above does not return true then return false below your not aloud to watch tv
  return false;
  }
}
// Test cases to check how the function responds to different inputs
console.log(canWatchTv(false, false));//This test case is showing that it is not a weekday so you are allowed to watch tv
console.log(canWatchTv(false, true)); //This test case is false Not a holiday and weekday and so not allowed
console.log(canWatchTv(true, true)); //This test case is true  Holiday even if weekday so you are allowed
console.log(canWatchTv(true, false));//This test case is true Holiday and not a weekday so you are allowed






// Function 2


// This function checks if two partners agree on a decision

function doTheyAgree(partner1Decision, partner2Decision) {// It takes two parameters partner1Decision and partner2Decision both expected to be booleans
  if (partner1Decision === partner2Decision) {// The if statement compares whether both decisions are exactly the same true/true or false/false
    return true; // If both decisions match return true they both agree
  }
    return false;  // If the decisions are different one true, one false, return false they disagree 
}

// Test cases to check different combinations of decisions
console.log(doTheyAgree(true, false));  // False one says yes, the other dont agree
console.log(doTheyAgree(false, false)); // True both say no  theyagree
console.log(doTheyAgree(false, true));  // False one says no, the other yes they dont agree
console.log(doTheyAgree(true, true));   // True both say yes they agree with each other



// Function 3

// This function checks whether something (like a shop) is open
function isOpen(weekday, month) {// It takes two parameters weekday and month
  return weekday !== "monday" && month !== "july"; // Returns true if it’s NOT Monday AND NOT July
}

// Test case Call the function with the weekday “tuesday” and month “june”
console.log(isOpen("tuesday", "june")); // true → It’s not Monday and not July, so open
 
