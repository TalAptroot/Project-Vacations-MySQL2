import React from "react";
import { FormGroup, FormControlLabel, Switch } from "@mui/material";

interface LabeledSwitchProps {
    label: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    checked: boolean; // 👈 הוספת checked כ־prop
}

export default function LabeledSwitch({ label, onChange, checked }: LabeledSwitchProps) {
    return (
        <FormGroup>
            <FormControlLabel
                control={<Switch onChange={onChange} checked={checked} />}
                label={label}
            />
        </FormGroup>
    );
}
