// Em Mac, o botao e os passos do Mac vem primeiro. Sem este ficheiro, aparecem os dois na mesma.
if (/Mac/.test(navigator.platform) && navigator.maxTouchPoints < 2) document.documentElement.classList.add('mac');
