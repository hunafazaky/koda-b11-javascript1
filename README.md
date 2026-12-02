# Flowchart

## Menghitung Luas dan Keliling Lingkaran

```mermaid

flowchart LR
  Start@{ shape: circle, label: Start}
  Input1@{ shape: lean-r, label: x}
  Proses1@{ shape: rectangle, label: y = x % 2}
  Cabang1@{ shape: diamond, label: y == 0}
  Hasil1@{ shape: lean-r, label: Genap}
  Hasil2@{ shape: lean-r, label: Ganjil}
  Stop@{ shape: dbl-circ, label: "Stop" }

  Start ---> Input1
  Input1 ---> Proses1
  Proses1 ---> Cabang1
  Cabang1 -- true --> Hasil1
  Cabang1 -- false --> Hasil2
  Hasil1 ---> Stop
  Hasil2 ---> Stop

```