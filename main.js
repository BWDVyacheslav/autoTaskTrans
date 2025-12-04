function build() {
    const needlesValues = document.querySelector(".needles")
    const needlesArr = needlesValues.value.split(" ")
    const clients = document.querySelector(".clients")
    const clientsArr = clients.value.split(" ")
    const costsTables = document.querySelector(".costs");
    const costsArr = costsTables.value.split("/")
    console.log(costsArr)


}

function buildTableHtml() {
    const pseudoNeedles = ['1', '2', '3', '4']
    const pseudoClients = ['4', '3', '2', '1']
    
}

const buildBtn = document.querySelector(".build")

buildBtn.addEventListener("click", (e) => {
    build();
})