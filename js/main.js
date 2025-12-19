const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const id = btn.id;

        if (id === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        } else if (id === "ac") {
            display.value = "";
        } else if (id === "de") {
            display.value = display.value.slice(0, -1);
        } else {
            display.value += id;
        }
    });
});
