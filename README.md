# Flowchart

## Menghitung Luas dan Keliling Lingkaran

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