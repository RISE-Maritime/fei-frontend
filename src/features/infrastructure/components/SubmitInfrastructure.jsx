import React from 'react';
import { useTranslation } from "react-i18next";

import { faClose, faPlusSquare } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "../../../common/components";
import { ActionButton } from "../../../common/buttons";
import './styles.css';
import { Header } from "../../../common/text"

import { Grid } from "../../../common/containers"

import Label from "../../../common/input/Label"
import { Input, Select, Checkbox } from "../../../common/input"

import { useMutation } from "@tanstack/react-query";

import * as Dialog from '@radix-ui/react-dialog';

const TYPES = ["hydrogen", "electricity"]

function SubmitInfrastructure() {
    const { t } = useTranslation();

    const { mutate, isError, status } = useMutation((data) =>
        fetch('/api/infrastructure', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((res) => res.json())
    )

    const handleSubmit = (e) => {
        e.preventDefault();
        mutate(state)
    }

    const [state, setState] = React.useState({
        name: null,
        capacity: null,
        latitude: null,
        longitude: null,
        operational_from_year: null,
        website: null,
        operational: false,
        public: false,
        type: null,
        subtype: null
    })

    const [submitDisabled, setSubmitDisabled] = React.useState(true)

    const [st, setSt] = React.useState([{ key: "", name: "" }])

    const typesTranslation = new Map(
        Object.entries({
            hydrogen: t("typesubtype.hydrogen"),
            electricity: t("typesubtype.electricity"),
        })
    )

    const buttonText = {
        idle: "Submit",
        loading: "Submitting ...",
        error: "Error!",
        success: "Success!"
    }

    React.useEffect(() => {
        if (state.type === "hydrogen") {
            setSt([{ key: "compressed", name: t("typesubtype.compressedhydrogen") }, { key: "liquid", name: t("typesubtype.liquidhydrogen") }])
        } else if (state.type === "electricity") {
            setSt([{ key: "landcurrent", name: t("typesubtype.landcurrent") }, { key: "charging", name: t("typesubtype.chargingelectricity") }])
        } else {
            setSt([{ key: "", name: "" }])
        }

        if (Object.values(state).every(value => value !== null)) {
            setSubmitDisabled(false)
            console.log("Submit Enabled")
        } else {
            setSubmitDisabled(true)
            console.log("Submit Disabled")

        }

    }, [state, t])

    React.useEffect(() => {
        if (status !== "idle") {
            setSubmitDisabled(true)
        }
    }, [status])



    console.log(isError)

    return <Dialog.Root>
        <Dialog.Trigger asChild>
            <ActionButton icon={<Icon icon={faPlusSquare} />}>
                {t("infrastructure.submitInfrastructure")}
            </ActionButton>
        </Dialog.Trigger>
        <Dialog.Portal>
            <Dialog.Overlay className="DialogOverlay" />
            <Dialog.Content className="DialogContent">
                <Dialog.Title className="DialogTitle"><Header type="h2">{t("infrastructure.submitInfrastructure")}</Header></Dialog.Title>
                <Dialog.Description className="DialogDescription">
                    {t("infrastructure.submitInfrastructureDescription")}
                </Dialog.Description>
                <Grid columnsTemplate="1fr 1fr" gap="1rem">
                    <Label label={t("infrastructure.name")}>
                        <Input
                            onChange={(e) => setState(s => ({ ...s, name: e.target.value }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.capacity")}>
                        <Input
                            type="number"
                            unit="kWh"
                            onChange={(e) => setState(s => ({ ...s, capacity: e.target.value }))}
                        />
                    </Label>

                    <Label label={t("infrastructure.latitude")}>
                        <Input
                            type="number"
                            unit="deg"
                            onChange={(e) => setState(s => ({ ...s, latitude: e.target.value }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.longitude")}>
                        <Input
                            type="number"
                            unit="deg"
                            onChange={(e) => setState(s => ({ ...s, longitude: e.target.value }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.operationalFromYear")}>
                        <Input
                            type="number"
                            onChange={(e) => setState(s => ({ ...s, operational_from_year: e.target.value }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.website")}>
                        <Input
                            onChange={(e) => setState(s => ({ ...s, website: e.target.value }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.type")}>
                        <Select items={TYPES.map(type => ({
                            key: type,
                            name: typesTranslation.get(type) ?? "Missing Translation"
                        }))}
                            selectedItem={state.type}
                            onChange={(val) => setState(s => ({ ...s, type: val }))}
                        />
                    </Label>
                    <Label label={t("infrastructure.subtype")}>
                        <Select
                            disabled={state.type === null}
                            selectedItem={state.subtype}
                            items={st}
                            onChange={(val) => setState(s => ({ ...s, subtype: val }))}
                        />
                    </Label>
                    <Checkbox
                        id="operational"
                        label={t("infrastructure.operational")}
                        checked={state.operational}
                        onCheckedChange={(val) => setState(s => ({ ...s, operational: val }))}
                    />
                    <Checkbox
                        id="public"
                        label={t("infrastructure.public")}
                        checked={state.public}
                        onCheckedChange={(val) => setState(s => ({ ...s, public: val }))}
                    />


                </Grid>
                <div style={{ display: 'flex', marginTop: 25, justifyContent: 'flex-end' }}>
                    <ActionButton disabled={submitDisabled} onClick={handleSubmit}>{buttonText[status]}</ActionButton>
                </div>
                {isError && isError}

                <Dialog.Close asChild>
                    <button className="IconButton" aria-label="Close">
                        <Icon icon={faClose} />
                    </button>
                </Dialog.Close>
            </Dialog.Content>
        </Dialog.Portal>
    </Dialog.Root >
};



export default SubmitInfrastructure


