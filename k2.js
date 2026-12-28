var KEY ="cases";
var memory = null;

function seedCases() {
    return [
        {id: "1" , title:"Запись 1" , text: " ki1" , images:[]},
        {id: "2" , title:"Запись 2" , text: " ki2" , images:[]},
        {id: "3" , title:"Запись 3" , text: " ki3" , images:[]},
        {id: "4" , title:"Запись 4" , text: " ki4" , images:[]},
    ];
}
function getCases( ) {
    try{
        var raw =localStorage.getItem(KEY);
        if (!raw) {
            var list = seedCases();
            try {localStorage.setItem(KEY, JSON.stringify(list))} catch(e) {}
                return list;
        }
        return JSON.parse(raw);
    } catch(e) {
        return memory || seedCases();
    }
}
function saveCases(list){
    memory = list;
    try{localStorage.setItem(KEY, JSON.stringify(list))} catch(e) {}
}
function getCase(id){
    var list = getCases ();
    for (var i=0; i<list.length; i++) {
        if(String(list([i].id)) === String(id)) return[i];
    }
    return null;
}