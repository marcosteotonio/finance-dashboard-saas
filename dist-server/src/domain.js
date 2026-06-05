export const product = {
    "slug": "finance-dashboard-saas",
    "title": "Finance Dashboard SaaS",
    "domain": "pequenos negócios",
    "accent": "oklch(57% 0.13 145)",
    "entities": [
        "Receitas",
        "Despesas",
        "Categorias",
        "Metas"
    ],
    "features": [
        "Fluxo de caixa",
        "Metas mensais",
        "Exportação CSV",
        "Indicadores por categoria"
    ],
    "api": "transacoes"
};
export const records = product.entities.map((name, index) => ({ id: index + 1, name, status: index % 2 === 0 ? 'Operacional' : 'Em revisão', owner: ['Operações', 'Produto', 'Suporte', 'Financeiro'][index % 4] }));
