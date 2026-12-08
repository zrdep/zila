<div align="center">

<img src="./frontend/public/images/readme/banner.svg" alt="Zila" width="760">

![Java](https://img.shields.io/badge/Java_21-1E2A18?style=flat-square&logo=openjdk&logoColor=F4EBD6)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-2B6221?style=flat-square&logo=springboot&logoColor=F4EBD6)
![React](https://img.shields.io/badge/React-9CCB6B?style=flat-square&logo=react&logoColor=1E2A18)
![TypeScript](https://img.shields.io/badge/TypeScript-E5A81F?style=flat-square&logo=typescript&logoColor=1E2A18)

</div>

---

## <img src="./frontend/public/images/zila-broto.svg" width="22" valign="middle"> O que é

O site da **Zila**, uma floricultura fictícia, com catálogo de produtos e design focado na experiência de quem visita.

## <img src="./frontend/public/images/zila-broto.svg" width="22" valign="middle"> Tecnologias

| Parte | Tecnologia | Pasta |
|---|---|---|
| Frontend | React 18 + TypeScript + Vite | [`frontend/`](./frontend) |
| Backend | Java 21 + Spring Boot 3 (Maven) | [`backend/`](./backend) |
| Build | JavaScript (`vite.config.js`) | [`frontend/vite.config.js`](./frontend/vite.config.js) |

## <img src="./frontend/public/images/zila-broto.svg" width="22" valign="middle"> Estrutura

```text
zila/
├── frontend/
│   ├── public/images/      # logo, broto e demais SVGs
│   └── src/
│       ├── components/     # Sprite, Topo, Rodape
│       ├── hooks/          # useTrilho, useFolhas, useAparecer, useProtecao
│       ├── App.tsx
│       └── style.css
└── backend/
    └── src/main/
        ├── java/br/com/zila/   # ZilaApplication e API
        └── resources/          # application.properties e site compilado
```

## <img src="./frontend/public/images/zila-broto.svg" width="22" valign="middle"> Como rodar

**Desenvolvimento** (dois terminais):

```bash
# frontend → http://localhost:5173
cd frontend
npm install
npm run dev

# backend → http://localhost:8080
cd backend
mvn spring-boot:run
```

**Produção** (o Spring Boot serve o site inteiro):

```bash
cd frontend
npm install
npm run build        # gera o site dentro de backend/src/main/resources/static

cd ../backend
mvn spring-boot:run  # http://localhost:8080
```

Para conferir se o backend está no ar: `GET /api/saude`.

## <img src="./frontend/public/images/zila-broto.svg" width="22" valign="middle"> Identidade

| Cor | Hex | Uso |
|---|---|---|
| ![](https://img.shields.io/badge/%20%20%20%20%20-F4EBD6?style=flat-circle) **Papel** | `#F4EBD6` | fundo |
| ![](https://img.shields.io/badge/%20%20%20%20%20-1E2A18?style=flat-circle) **Tinta** | `#1E2A18` | texto e rodapé |
| ![](https://img.shields.io/badge/%20%20%20%20%20-2B6221?style=flat-circle) **Verde** | `#2B6221` | caule e brotos |
| ![](https://img.shields.io/badge/%20%20%20%20%20-9CCB6B?style=flat-circle) **Folha** | `#9CCB6B` | detalhes |
| ![](https://img.shields.io/badge/%20%20%20%20%20-E5A81F?style=flat-circle) **Sol** | `#E5A81F` | pólen e destaques |

Fontes: **Anton** nos títulos e **DM Sans** no texto.