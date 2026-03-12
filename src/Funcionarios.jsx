import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";
function Funcionarios() {
// Estado que armazena os dados vindos do backend
const [funcionarios, setFuncionarios] = useState([]);
// Estado para armazenar o texto digitado na busca
const [busca, setBusca] = useState("");
// useEffect executa quando o componente carrega
// Faz a requisição para o Spring Boot
useEffect(() => {
fetch("http://localhost:8080/api/funcionarios")
.then((res) => res.json())
.then((data) => setFuncionarios(data));
}, []);
// Filtro de busca pelo nome do aluno
const funcionariosFiltrados = funcionarios.filter((funcionarios) =>
funcionarios.nome.toLowerCase().includes(busca.toLowerCase()) //posso buscar em funcionario.salario
);

// Definição das colunas da DataGrid
const columns = [
{ field: "id", headerName: "Id", flex: 1 },
{ field: "nome", headerName: "Nome", flex: 2 },
{ field: "cargo", headerName: "Cargo", flex: 2 },
{ field: "salario", headerName: "Salario", flex: 2 },
];
return (
<Container>
{/* Título da página */}
<Typography variant="h4" sx={{ mt: 4 }}>
Lista de Funcionarios
</Typography>
{/* Campo de busca */}
<TextField
label="Buscar por Nome"
variant="outlined"
fullWidth
sx={{ my: 2 }}
onChange={(e) => setBusca(e.target.value)}
/>
{/* Paper cria efeito de cartão na tabela */}
<Paper sx={{ height: 400 }}>
<DataGrid
rows={funcionariosFiltrados} // Dados exibidos
columns={columns} // Colunas configuradas
pageSize={5} // Quantidade de linhas por página
rowsPerPageOptions={[5, 10]} // Opções de paginação
getRowId={(row) => row.id} // Define o ID único de cada linha
/>
</Paper>
</Container>
);
}
export default Funcionarios;