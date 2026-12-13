---
name: calculo-fiscal-espana
description: Úsalo cuando vayas a crear, cambiar o revisar cualquier cálculo de IRPF, Seguridad Social, salario neto, subida salarial o autónomos en esta web. Contiene la fórmula, los supuestos y los casos de prueba que deben cuadrar antes de publicar.
---

# Cálculo fiscal España

## Cuándo usar este skill
Cuando toques la fórmula, los tramos, la Seguridad Social, el mínimo personal y familiar, los ajustes avanzados o añadas una calculadora nueva de salario neto o autónomos.

## Fórmula actual de subida salarial
- Base liquidable = sueldo bruto anual - Seguridad Social - 2.000 € de otros gastos deducibles de rendimientos del trabajo, con los ajustes que apliquen en ajustes avanzados.
- Seguridad Social orientativa 2026: 6,50 % hasta el tope anual vigente, más cuota adicional de solidaridad por encima del tope. Verificar el tope cada año antes de cambiarlo.
- IRPF por tramos sobre la base liquidable. Escala general de referencia por defecto: 19 %, 24 %, 30 %, 37 %, 45 % y 47 %, con límites 12.450 €, 20.200 €, 35.200 €, 60.000 € y 300.000 €.
- Solo la parte que supera cada límite tributa al tipo nuevo, nunca todo el sueldo.
- Mínimo personal general por defecto: 5.550 €, tributación individual, menor de 65 años, sin hijos y sin discapacidad. Su efecto reduce la cuota.
- En ajustes avanzados: sustituir la escala autonómica de referencia por la de la comunidad autónoma elegida, añadir mínimo por descendientes, mínimo por discapacidad y ajustes de situación familiar. País Vasco y Navarra, régimen foral propio, no incluidos y avisarlo.

## Casos de prueba obligatorios, ajustes por defecto
Deben dar esto con margen de 2 €. Si no cuadran, parar, enseñar desglose y no publicar.

### Subida salarial
- 39.000 € + 3.000 € de subida = +1.818,60 € netos al año.
- 23.500 € + 2.000 € de subida = +1.322,65 € netos al año.
- 64.000 € + 4.000 € de subida = +2.354,49 € netos al año.
- Nuevo salario equivalente: 39.000 € a 42.000 € debe dar lo mismo que 39.000 € + 3.000 €.

### Salario neto (reutilizando el mismo motor)
- 23.500 € brutos = 18.856,10 € netos al año; 1.571,34 € en 12 pagas; 1.346,86 € en 14 pagas.
- 39.000 € brutos = 29.014,50 € netos al año; 2.417,88 € en 12 pagas; 2.072,46 € en 14 pagas.
- 64.000 € brutos = 43.902,94 € netos al año; 3.658,58 € en 12 pagas; 3.135,92 € en 14 pagas.

## Desglose que debes enseñar si algo no cuadra
Seguridad Social antes y después, base liquidable antes y después, cuota IRPF antes y después, tipo medio antes y después, tipo marginal antes y después y neto extra. Sin redondear a centenas y sin aplicar el tipo marginal más alto a toda la subida.

## Para calculadoras futuras
- Salario neto: reutilizar este mismo motor, no crear una fórmula paralela. Añadir casos de prueba propios antes de publicar.
- Autónomos y salto: cuota por rendimientos netos, IVA, IRPF por pagos fraccionados y gastos deducibles deben explicarse con supuestos claros y casos de prueba propios. No mezclar con la fórmula de asalariado sin desglose.
- Toda calculadora nueva necesita: supuestos visibles, aviso orientativo, sin guardar datos y casos de prueba que cuadren al céntimo o con margen de 2 €.