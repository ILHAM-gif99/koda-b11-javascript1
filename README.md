### FLOWCHART
```mermaid

flowchart LR

A@{ shape: circle, label: "Mulai"}
B@{ shape: lean-l, label: "r"}
C@{ shape: diamond, label: "(r % 7) == 0"}
D@{ shape: rect, label: "phi = 22/7"}
E@{ shape: rect, label: "phi = 3,14"}
F@{ shape: rect, label: "luas = phi x r^2"}
G@{ shape: lean-l, label: "luas"}
H@{ shape: rect, label: "keliling = 2 x phi x r"}
I@{ shape: lean-l, label: "keliling"}
J@{ shape: dbl-circ, label: "Selesai"}

A-->B
B-->C
C-->|Iya|D
C-->|Tidak|E
D & E --> F
F --> G
G --> H
H --> I
I --> J
```
### DESKRIPTIF
1. membuat variable lingkaran dengan type data object
2. Membuat object  dengan key r
3. Membuat key phi
kemudian membuat method keliling untuk menghitung keliling dan Method luas untuk menghitung luas
3. membuat object tampilkan untuk menampilkan hasil dari perhitungan keliling dan luas