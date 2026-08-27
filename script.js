function apertou1() {
    console.log('apertou')

    fetch('db.json').then(resposta => resposta.json()).then(corpo => {console.log(corpo) 
    document.getElementById('imagem').innerHTML = corpo.image
    document.getElementById('nome').innerHTML = corpo.name})
   
}

function apertou2() {
    console.log('apertou2')
    fetch('db.json').then(resposta => resposta.json()).then(corpo => {document.getElementById('imagem').innerHTML = corpo.image2
    document.getElementById('nome').innerHTML = corpo.name2}
    )
    
}

function apertou3() {
    console.log('apertou3')
    fetch('db.json').then(resposta => resposta.json()).then(corpo => {document.getElementById('imagem').innerHTML = corpo.image3
    document.getElementById('nome').innerHTML = corpo.name3}
    )
}