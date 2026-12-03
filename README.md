# Menghitung Luas dan Keliling Lingkaran

## Penjelasan

"circle" adalah objek yang memiliki nilai dan methods yang berhubungan dengan lingkaran. Anda dapat mengubah nilai radius, mengambil nilai pi terbaik, mengambil nilai luas atau keliling, dan menampilkan nilai luas dan keliling ke dalam konsol.

### Menentukan nilai radius

Nilai default lingkaran sudah ditentukan, namun Anda dapat menentukan nilai radius dengan kode berikut:

```js
const myOwnRadius = 21
circle.radius = myOwnRadius
console.log(circle.radius)
```

### Mendapatkan nilai pi paling efektif

Untuk mendapatkan nilai pi yang efektif untuk radius yang sudah ditentukan, Anda dapat mendapatkannya dengan kode berikut:

```js
const pi = circle.piValue()
console.log(pi)
```

### Mendapatkan nilai luas lingkaran

Untuk mendapatkan nilai luas lingkaran, Anda dapat menggunakan kode berikut:

```js
const area = circle.areaCount()
console.log(araa)
```

### Mendapatkan nilai keliling lingkaran

Untuk mendapatkan nilai keliling lingkaran, Anda dapat menggunakan kode berikut:

```js
const circumference = circle.circumferenceCount()
console.log(circumference)
```

### Menampilkan hasil luas dan keliling pada konsol

Untuk menampilkan hasil luas dan keliling dari radius yang diberikan, Anda dapat menggunakan kode berikut:

```js
circle.displayResult()
```

---

## Flowchart

```mermaid

flowchart TB
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: r}
  Proses1@{ shape: rect, label: y = r % 7}
  Cabang1@{ shape: diamond, label: y == 0}
  Proses2@{ shape: rect, label: pi = 22/7}
  Proses3@{ shape: rect, label: pi = 3.14}
  Proses4@{ shape: rect, label: Luas = pi * r * r}
  Proses5@{ shape: rect, label: Keliling = pi * r * 2}
  Hasil3@{ shape: lean-r, label: Luas}
  Hasil4@{ shape: lean-r, label: Keliling}
  Stop@{ shape: dbl-circ, label: "Stop" }

  Start ---> Input1
  Input1 ---> Proses1
  Proses1 ---> Cabang1
  Cabang1 -- true --> Proses2
  Cabang1 -- false --> Proses3
  Proses2 ---> Proses4
  Proses3 ---> Proses4
  Proses4 ---> Proses5
  Proses5 ---> Hasil3
  Hasil3 ---> Hasil4
  Hasil4 ---> Stop
```
