
const rupees = Number(prompt("Enter bill rupees:"));
const paise = Number(prompt("Enter bill paise:"));

const totalPaise = rupees * 100 + paise;

const people = Number(prompt("How many people are sharing?"));

if (people < 1) {
    console.log("Number of people must be at least 1.");
} else {

    function shareFor(totalPaise, people, person) {
        const base = Math.floor(totalPaise / people);
        const extra = totalPaise % people;

        if (person <= extra) {
            return base + 1;
        } else {
            return base;
        }
    }

    function asRupees(paise) {
        const rupees = Math.floor(paise / 100);
        const remainingPaise = paise % 100;

        return rupees + " rupees " + remainingPaise + " paise";
    }

    let sum = 0;

    for (let person = 1; person <= people; person++) {
        const share = shareFor(totalPaise, people, person);

        console.log("Person", person, "pays", asRupees(share));

        sum = sum + share;
    }

    console.log("Total of shares:", asRupees(sum));
    console.log("Original bill:", asRupees(totalPaise));
    console.log("Shares equal bill:", sum === totalPaise);
}
