const { Buffer } = require('buffer');
const fs = require('fs');

function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function fromBase(str, baseStr) {
    const base = BigInt(baseStr);
    let num = 0n;
    const digits = '0123456789abcdefghijklmnopqrstuvwxyz';
    for (let i = 0; i < str.length; i++) {
        const c = str[i].toLowerCase();
        const index = digits.indexOf(c);
        if (index === -1 || BigInt(index) >= base) {
            throw new Error(`Invalid digit ${c} for base ${base}`);
        }
        num = num * base + BigInt(index);
    }
    return num;
}

function solveCase(data) {
    const points = [];
    for (const key in data) {
        if (key === "keys") continue;
        const value = data[key];
        if (typeof value === 'object' && value.base !== undefined && value.value !== undefined) {
            const x = parseInt(key, 10);
            if (isNaN(x)) continue;
            const base = value.base;
            const valueStr = value.value;
            let y;
            try {
                y = fromBase(valueStr, base);
            } catch (e) {
                console.error(e);
                continue;
            }
            points.push({ x: BigInt(x), y });
        }
    }

    if (points.length === 0) {
        return "0";
    }

    let totalNum = 0n;
    let totalDen = 1n;

    for (let i = 0; i < points.length; i++) {
        let num = points[i].y;
        let den = 1n;
        for (let j = 0; j < points.length; j++) {
            if (i !== j) {
                num *= -points[j].x;
                den *= (points[i].x - points[j].x);
            }
        }
        let newDen = totalDen * den;
        let newNum = totalNum * den + num * totalDen;
        const g = gcd(newNum, newDen);
        newNum /= g;
        newDen /= g;
        totalNum = newNum;
        totalDen = newDen;
    }

    if (totalDen !== 1n) {
        if (totalNum % totalDen === 0n) {
            totalNum /= totalDen;
        } else {
            throw new Error("Constant term is not integer");
        }
    }

    return totalNum.toString();
}

function main() {
    const files = ['input1.json', 'input2.json']; // test case files
    for (const file of files) {
        const input = fs.readFileSync(file, 'utf8').trim();
        const data = JSON.parse(input);
        const result = solveCase(data);
        console.log(result);
    }
}

main();
