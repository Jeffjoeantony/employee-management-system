CREATE TABLE "error_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"error_name" varchar(100),
	"error_message" text,
	"stack_trace" text,
	"endpoint" text,
	"method" varchar(10),
	"ip_address" varchar(45),
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "request_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"method" varchar(10) NOT NULL,
	"endpoint" text NOT NULL,
	"status_code" integer NOT NULL,
	"response_time" integer NOT NULL,
	"ip_address" varchar(45),
	"user_agent" text,
	"log_level" varchar(10) NOT NULL,
	"created_at" timestamp DEFAULT now()
);
