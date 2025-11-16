"use client";

import { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  FormControlLabel,
  Checkbox,
  Button
} from "@mui/material";
import { motion } from "framer-motion";

export const RsvpForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [parts, setParts] = useState({
    groomHouse: false,
    brideHouse: false,
    ceremony: false,
    reception: false
  });

  const partKeys = [
    "groomHouse",
    "brideHouse",
    "ceremony",
    "reception"
  ] as const;

  const togglePart = (part: typeof partKeys[number]) =>
    setParts((prev) => ({ ...prev, [part]: !prev[part] }));

  const handleSubmit = () => {
    const data = { name, email, phone, parts };
    console.log("RSVP submitted:", data);
    alert("Շնորհակալություն! Ձեր պատասխանն ուղարկվել է։");

    setName("");
    setEmail("");
    setPhone("");
    setParts({
      groomHouse: false,
      brideHouse: false,
      ceremony: false,
      reception: false
    });
  };

  return (
    <Box id="rsvp-section" sx={{ py: 12, maxWidth: 500, mx: "auto", px: 2 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Typography
          variant="h5"
          sx={{ mb: 4, textAlign: "center", fontWeight: 700 }}
        >
          Խնդրում ենք հաստատել Ձեր ներկայությունը
        </Typography>

        <Box sx={{ display: "grid", gap: 3 }}>
          {[
            { label: "Անուն, Ազգանուն", value: name, setter: setName },
            { label: "Էլ․ հասցե", value: email, setter: setEmail },
            { label: "Հեռախոս", value: phone, setter: setPhone }
          ].map((field, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <TextField
                label={field.label}
                fullWidth
                value={field.value}
                onChange={(e) => field.setter(e.target.value)}
              />
            </motion.div>
          ))}

          <Typography sx={{ fontWeight: 600 }}>
            Կրկնուղիներ (Որտեղ կգաք):
          </Typography>

          {partKeys.map((part, i) => (
            <motion.div
              key={part}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={parts[part]}
                    onChange={() => togglePart(part)}
                  />
                }
                label={{
                  groomHouse: "Փեսայի տուն",
                  brideHouse: "Հարսի տուն",
                  ceremony: "Պսակադրություն",
                  reception: "Հարսանեկան հանդիսություն"
                }[part]}
              />
            </motion.div>
          ))}

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="contained" onClick={handleSubmit} sx={{ mt: 2 }}>
              Ուղարկել
            </Button>
          </motion.div>
        </Box>
      </motion.div>
    </Box>
  );
};
