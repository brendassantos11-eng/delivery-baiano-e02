# delivery-baiano-e02

## Banco de dados (PostgreSQL)
Para testar sem instalar nada: db-fiddle.com, Database PostgreSQL 17.
Cole o `db/schema.sql` e, embaixo, o `db/seed.sql` no painel Schema SQL,
as consultas do `db/consultas.sql` no Query SQL, e clique em Run.
Na máquina, precisa do PostgreSQL 16 ou mais novo e do pgAdmin 4.
1. No pgAdmin: Databases > Create > Database, nome `delivery`.
2. Botão direito no `delivery` > Query Tool > Open File > `db/schema.sql` > F5.
3. Open File > `db/seed.sql` > F5.
4. Para conferir: `db/consultas.sql`, uma consulta por vez.
Para recomeçar do zero, rode o `schema.sql` e o `seed.sql` de novo.
Pelo psql (SQL Shell, no Windows), as barras do caminho são `/`:
\c delivery
\i 'D:/projetos/delivery-baiano-e02/db/schema.sql'
\i 'D:/projetos/delivery-baiano-e02/db/seed.sql'
A senha do postgres não vai no README nem em lugar nenhum do repositório.


