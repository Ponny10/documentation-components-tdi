export const calcularSangre = (altura: number, peso: number, sexo: number): number => {
    const masculino = sexo === 2;

    const pulgadas = altura * 39.37;
    const libras = peso * 2.205;

    const mult1 = (masculino ? 0.006012 : 0.005835) * Math.pow(pulgadas, 3);

    const mult2 = (masculino ? 14.6 : 15) * libras + 604;

    return (mult1 + mult2) / 1000;
};
