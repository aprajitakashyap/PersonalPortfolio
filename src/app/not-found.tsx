"use client";

import Link from "next/link";
import { ArrowLeft, Home, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { m as motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 py-24 text-center">
      <div className="relative z-10 max-w-lg">
        <p className="meta text-accent-primary">Error / 404</p>

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="display-tight mt-4 block font-display text-[7rem] font-semibold text-text-primary md:text-[9rem]">
            404
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mt-4"
        >
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-text-primary sm:text-3xl">
            This route has no handler.
          </h1>
          <p className="mt-4 text-base text-text-secondary">
            {"The page you asked for is not here. It may have moved, or the address may have changed."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mt-10 flex flex-col justify-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group h-11 rounded-sm px-6 font-geist text-sm font-medium"
          >
            <Link href="/#home">
              <Home className="mr-2 h-4 w-4" aria-hidden="true" />
              Back home
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-11 rounded-sm border-border px-6 font-geist text-sm font-medium text-text-primary hover:bg-card"
          >
            <Link href="/#contact">
              <Mail className="mr-2 h-4 w-4" aria-hidden="true" />
              Contact
            </Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.4 }}
        className="absolute bottom-8 meta text-text-muted"
      >
        Aprajita Kashyap · Portfolio
      </motion.div>
    </div>
  );
}
