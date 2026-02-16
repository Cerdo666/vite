# DAWBIO2 - A3 Gestió d'APIs (DWEC)

Projecte client React + Vite que es connecta a l'API FastAPI del repositori base:  
https://gitlab.com/xtec/python/vite

**Nom i cognoms:** Luis Cazorla  
**Grup:** DAWBIO2  
**Professor:** Miquel Àngel Amorós

## Funcionalitats implementades

- Rol visitant: mapa de centres mèdics amb Pigeon Maps (ruta principal /)
- Autenticació JWT + control d'accessos per rol (patient, doctor, admin)
- Pàgina de benvinguda + logout per usuaris loguejats
- Rol patient: formulari d'edició de dades pròpies amb validacions completes (yup + react-hook-form)
- Rol admin/doctor: llistat de pacients amb cerca, ordenació per nom (A-Z), crear/editar/eliminar pacients
- UX fluida amb missatges clars d'èxit/error i estils Bootstrap

## Usuaris de prova (creats automàticament pel backend)

- test_patient / pass123 → rol patient
- test_patient2 / pass1234 → rol patient
- test_doctor / pass123 → rol doctor
- test_admin / pass123 → rol admin

## Pacients de prova creats a la base de dades (JSON)

```json
[
  {"username": "test_patient", "name": "Miquel", "birthDate": "1982-11-01"},
  {"username": "test_patient2", "name": "Maria", "birthDate": "1989-11-01"},
  {"username": "diagpatient", "name": "Diag Patient", "birthDate": "1990-01-01"},
  {"username": "apptpatient", "name": "Appt Patient", "birthDate": "1990-01-01"},
  {"username": "filepatient", "name": "File Patient", "birthDate": "1990-01-01"},
  {"username": "filepatient2", "name": "File Patient 2", "birthDate": "1990-01-01"}
]


## Ejecutar con:
deno task server   # Backend
deno task client   # Frontend