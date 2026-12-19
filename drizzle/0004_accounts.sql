CREATE TABLE `hb_accounts` (
	`username` text PRIMARY KEY NOT NULL,
	`id` text NOT NULL,
	`salt` text NOT NULL,
	`digest` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `hb_accounts_id_unique` ON `hb_accounts` (`id`);--> statement-breakpoint
CREATE TABLE `hb_limits` (
	`key` text PRIMARY KEY NOT NULL,
	`attempts` integer NOT NULL,
	`expires` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `hb_sessions` (
	`digest` text PRIMARY KEY NOT NULL,
	`account` text NOT NULL,
	`expires` integer NOT NULL,
	FOREIGN KEY (`account`) REFERENCES `hb_accounts`(`id`) ON UPDATE no action ON DELETE no action
);
