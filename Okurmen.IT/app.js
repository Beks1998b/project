console.log("Добро пожаловать в учебный центр Окурмэн!");

document.querySelectorAll(".card").forEach(card=>{
    card.addEventListener("click",()=>{
        alert("Спасибо за интерес к учебному центру Окурмэн!");
    });
});