function openDoor(div, number, text, img) {
    const today = new Date();
    const day = today.getDate(); // aktueller Tag im Monat

   // Sperre, wenn der Tag noch nicht erreicht ist
    if (number > day) {
        div.style.cursor = 'not-allowed';
        div.style.filter = 'grayscale(0.5)';
        div.innerHTML = number; // Zeige nur die Zahl
        return; // Türchen noch nicht öffnen
    }

    // Türchen öffnen
    div.innerHTML = text;
    div.style.fontSize = '20px';
    div.style.display = 'flex';
    div.style.flexDirection = 'column';
    div.style.justifyContent = 'flex-start'; // Text oben
    div.style.alignItems = 'center';
    div.style.paddingTop = '10px';
    div.style.textAlign = 'center';
    div.style.backgroundImage = `url("${img}")`;
    div.style.backgroundSize = 'cover';
    div.style.backgroundPosition = 'center';
    div.style.backgroundRepeat = 'no-repeat';
}
function door1(div){
    div.innerHTML = 'Du bisch s Beste was mir jeh passiert isch❤️';
    div.style.fontSize = '20px';
    div.style.display = 'flex';
    div.style.flexDirection = 'column';
    div.style.justifyContent = 'flex-start'; // Text oben
    div.style.alignItems = 'center';
    div.style.paddingTop = '10px';
    div.style.textAlign = 'center';
    div.style.backgroundImage = 'url("images/bild1.jpg")';
    div.style.backgroundSize = 'cover';
    div.style.backgroundPosition = 'center';
    div.style.backgroundRepeat = 'no-repeat';
    div.style.width = '250px';
    div.style.height = '250px';
}
function door2(div){
    div.innerHTML = 'Du machsch mich zum glücklichste Mensch uf dere Welt❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild2.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door3(div){
    div.innerHTML = 'Liebe di bis zum Mond und zrugg❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild3.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door4(div){
    div.innerHTML = 'Mit dir isch alles Einfach❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild4.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door5(div){
    div.innerHTML = 'Die beste Erlebnisse si alli mit diär gsi❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild5.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}
function door6(div){
    div.innerHTML = 'Blib so wie du bisch. Du bisch Perfekt❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild6.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door7(div){
    div.innerHTML = 'Ig Liebe alles a diär. Au dini verrückti Site❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild7.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door8(div){
    div.innerHTML = 'Danke das du alles für mi machsch und immer für mi do bisch❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild8.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door9(div){
    div.innerHTML = 'Es gid nüd schöners als dich Lächle z gseh😍';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild9.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door10(div){
    div.innerHTML = 'Du bisch am Morge de erst und am Obe de letzt Gedanke wo ig ha❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild10.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door11(div){
    div.innerHTML = 'Freu mi uf ganz vell witeri schöni Momente mit diär❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild11.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door12(div){
    div.innerHTML = 'Du bisch mini Welt und chönt nid ohni di❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild12.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door13(div){
    div.innerHTML = 'Bi dir fühl ig mi wohl u cha si wer ig bi❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild13.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door14(div){
    div.innerHTML = 'Nid nur du sondern dini ganz Familie isch super❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild14.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door15(div){
    div.innerHTML = 'Bi jede Tag mega Dankbar das du im 2020 euis Esse bracht hesch❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild15.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}
function door16(div){
    div.innerHTML = 'Mit diär wirds nie Langwilig❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild16.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door17(div){
    div.innerHTML = 'Du gisch mir immer Chraft au wenn ig si selber nid ha❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild17.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door18(div){
    div.innerHTML = 'Vermisse di jede Tag wo ig nid bi diär bi❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild18.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door19(div){
    div.innerHTML = 'Es fühlt sich alles besser a mit diär❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild19.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door20(div){
    div.innerHTML = 'Für mi gids nur 1 Zuekunft und die isch mit diär❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild20.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door21(div){
    div.innerHTML = 'Danke das du alles für mi machsch❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild21.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door22(div){
    div.innerHTML = 'Weiss gar nüme wie s gsi isch ohni di❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild22.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door23(div){
    div.innerHTML = 'Schön hend iär mi i euies Drüeck ufgno❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild23.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px';
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}

function door24(div){
    div.innerHTML = 'Wünsche diär mega schöni Festtäg min Schatz❤️ Liebe di über alles❤️';
    div.style.fontSize = '20px';
    div.style.fontSizePosition = 'center'; 
    div.style.backgroundImage = 'url("images/bild24.jpg")'; 
    div.style.backgroundSize = 'cover';      
    div.style.backgroundPosition = 'center'; 
    div.style.backgroundRepeat = 'no-repeat'; 
    div.style.width = '250px'; 
    div.style.height = '250px';
    div.style.display = 'flex';
    div.style.alignItems = 'center';
    div.style.justifyContent = 'center';
    div.style.textAlign = 'center';
}