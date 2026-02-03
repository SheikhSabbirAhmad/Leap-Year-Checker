function leapYear(year){
    if((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){
        console.log(year," It is a leap Year");
        return year;
    }
    else{
        console.log(year," It is not a leap Year");
        return year;
    }
}

const  input = 2024;
leapYear(input);