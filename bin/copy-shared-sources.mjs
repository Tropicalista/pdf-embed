/**
 * Copia in build/sources i sorgenti dei package condivisi: il loro repository è
 * privato e WordPress.org chiede che siano consultabili. Non vengono mai caricati.
 */
import { cpSync } from 'node:fs';

cpSync(
	'node_modules/@formello-forms/admin-ui/src',
	'build/sources/admin-ui',
	{ recursive: true, dereference: true }
);
