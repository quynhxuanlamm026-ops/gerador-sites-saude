CREATE TABLE `generated_sites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`cnpjUrl` varchar(255) NOT NULL,
	`cnpj` varchar(20) NOT NULL,
	`razaoSocial` text NOT NULL,
	`nomeFantasia` text NOT NULL,
	`zipUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `generated_sites_id` PRIMARY KEY(`id`)
);
