# Menghitung Luas dan Keliling Lingkaran

## Penjelasan

### Tentang kode

Ini adalah program perhitungan yang berhubungan dengan lingkaran. Anda dapat mengambil nilai pi terbaik, mengambil nilai luas atau keliling, dan menampilkan nilai luas dan keliling ke dalam konsol berdasarkan nilai radius yang Anda inginkan.

### Penjelasan kode

Kode ini dibuat menggunakan JavaScript function dengan sistem callback. Fungsi `areaCount` dan `circumferenceCount` membutuhkan fungsi `piValue` yang dikirim melalui parameter bersama dengan nilai radius, sedangkan fungsi `displayResult` membutuhkan nilai radius, callback `piValue` dan callback antara `areaCount` atau `circumferenceCount` agar dapat berjalan.

### Mendapatkan nilai pi paling efektif

Untuk mendapatkan nilai pi yang efektif untuk radius yang sudah ditentukan, Anda dapat mendapatkannya dengan kode berikut:

```js
const pi = piValue(10);
console.log(pi);
```

### Mendapatkan nilai luas lingkaran

Untuk mendapatkan nilai luas lingkaran, Anda dapat menggunakan kode berikut:

```js
const area = areaCount(piValue, 10);
console.log(area.value);
```

### Mendapatkan nilai keliling lingkaran

Untuk mendapatkan nilai keliling lingkaran, Anda dapat menggunakan kode berikut:

```js
const circumference = circumferenceCount(piValue, 10);
console.log(circumference.value);
```

### Menampilkan hasil luas dan keliling pada konsol

Untuk menampilkan hasil luas dan keliling dari radius yang diberikan, Anda dapat menggunakan kode berikut:

```js
displayResult(10, piValue, circumferenceCount);
displayResult(10, piValue, areaCount);
```

---

## Flowchart

```mermaid

flowchart TB
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: radius}
  Proses1@{ shape: rect, label: y = radius % 7}
  Cabang1@{ shape: diamond, label: y == 0}
  Proses2@{ shape: rect, label: pi = 22/7}
  Proses3@{ shape: rect, label: pi = 3.14}
  Proses4@{ shape: rect, label: area = pi * radius * radius}
  Proses5@{ shape: rect, label: circumference = pi * radius * 2}
  Hasil3@{ shape: lean-r, label: area}
  Hasil4@{ shape: lean-r, label: circumference}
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
