let heroi = "Bruna"
let xp = 6087
let nivel = "null"

switch (xp) {
        case xp <= 1000:
        nivel = "Ferro"
        break;

        case xp >= 1001 && xp < 2000:
        nivel = "Bronze"
        break;

        case xp >= 2001 && xp < 5000:
        nivel = "Prata Ouro"
        break;

        case xp >= 5001 && xp < 8000:
        nivel = "Platina Diamante"
        break;

        case xp >= 8001 && xp < 9000:
        nivel = "Ascendente"
        break;

        case xp >= 9001 && xp < 10000:
        nivel = "Imortal"
        break;

        case xp >= 10001:
        nivel = "Radiante"
        break;

}

console.log ("O Herói de nome" + heroi + "está no nível " + nivel)
console.log (`O Herói de nome ${heroi} está no nível ${nivel}`)