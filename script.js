
const calculateBtn=document.getElementById("calculate-btn");

const calculateBill = () => {
    const amount=parseFloat(document.getElementById("bill-amount").value);
    const rating=parseFloat(document.getElementById("service-rating").value);
    const noOfPeople=parseInt(document.getElementById("num-people").value);

    if(amount<0 || isNaN(amount))
    {
        alert("Please enter a valid bill amount");
        return;
    }
    else if(noOfPeople<=0)
    {
        alert("People should be atleast one member")
    }

    const tipAmount=parseFloat(amount * rating);
    const totalBill=parseFloat(amount + tipAmount);
    const perPerson=parseFloat(totalBill/noOfPeople);
    const tipForPerson=tipAmount/noOfPeople;

    document.getElementById("tip-amount-display").textContent=tipAmount.toFixed(2);
    document.getElementById("total-bill-display").textContent=totalBill.toFixed(2);
    document.getElementById("per-person-display").textContent=perPerson.toFixed(2);
    document.getElementById("tip-per-person-display").textContent=tipForPerson.toFixed(2);

}