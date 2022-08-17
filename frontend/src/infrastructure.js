import * as React from "react";
import { List, Edit, Create, NullableBooleanInput, required, SelectInput, useRecordContext, choices, SimpleForm, Datagrid, regex, email, TextField, NumberField, UrlField, BooleanField, EmailField, NumberInput, TextInput, BooleanInput, minValue, maxValue, minLength, maxLength } from 'react-admin';
import { useWatch } from 'react-hook-form';

const types = ['hydrogen', 'electricity']

const subtypes = {
    hydrogen: [
        'liquid','compressed',''
    ],
    electricity: [
        'charging','land current',''
    ]
}

const toChoices = items => items.map(item => ({id: item, name: item}))

const SubtypeInput = props => {
    const type = useWatch({name: 'type'})
    return (
        <SelectInput 
            choices={type ? toChoices(subtypes[type]) : []}
            validate={[choices(subtypes[type], 'Must choose a subtype.'),required("Mandatory input.")]}
            {...props}
        />
    )
}


// Fix for null values
// Source: https://github.com/marmelab/react-admin/issues/7782#issuecomment-1163234000
const NullableTextInput = ({format = (value) => value, parse = (input) => input, ...props}) => (
    <TextInput 
        {...props} 
        format={(value) => format(value || '')} 
        parse={(input) => parse(input === '' ? null : input)} 
    />
)

export const InfrastructureList = () => (
    <List>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <TextField source="name" />
            <NumberField source="capacity" />
            <BooleanField source="operational" />
            <BooleanField source="public" />
            <TextField source="operational_from_year" />
            <NumberField source="latitude" />
            <NumberField source="longitude" />
            <TextField source="type" />
            <TextField source="subtype" />
            <UrlField source="website" />
            <EmailField source="email" />
            <TextField source="telephone" />
            <BooleanField source="approved" />
        </Datagrid>
    </List>
);

const InfrastructureName = () => {
    const record = useRecordContext();
    return <span>Infrastructure: {record ? `"${record.name}"` : ''}</span>;
};

const validateName = [minLength(3,"Must be at least 3 characters."),maxLength(255,"Must not exceed 255 characters."),required("Mandatory input.")]
const validateCoordinate = [minValue(-90,"Must be a value between -90.0 and 90.0"), maxValue(90, "Must be a value between -90.0 and 90.0"),required("Mandatory input.")]
const validateCapacity = [minValue(100,"Must be a value between 100 and 10,0000"), maxValue(10000, "Must be a value between 100 and 10,0000"),required("Mandatory input.")]
const validateOperationalFrom = [minValue(1900,"Must be a value between 1900 to 2100"), maxValue(2100, "Must be a value between 1900 to 2100"),required("Mandatory input.")]
const validateType =  [choices(types, 'Must choose a type.'),required("Mandatory input.")];
const validateWebsite = regex(/[-a-zA-Z0-9@:%._+~#=]{1,256}.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/, 'Must be a valid URL');
const validateEmail = email("Must be a valid email.")
const validateTelephone = regex(/^[+]?[(]?[0-9]{2,3}[)]?([-\s.]?[0-9])+/,"Must be a valide telephone number (e.g. +46 123 123)")

export const InfrastructureEdit = () => (
    <Edit title={<InfrastructureName />}>
        <SimpleForm>
            <TextInput disabled source="name" validate={validateName}/>
            <NumberInput source="capacity" validate={validateCapacity}/>
            <BooleanInput source="operational" validate={required("Mandatory input.")}/>
            <BooleanInput source="public" validate={required("Mandatory input.")}/>>
            <NumberInput source="operational_from_year" validate={validateOperationalFrom} />
            <NumberInput source="latitude" validate={validateCoordinate}/>
            <NumberInput source="longitude" validate={validateCoordinate}/>
            <SelectInput source="type" choices={toChoices(types)} validate={validateType}/>
            <SubtypeInput source="subtype" />
            <NullableTextInput source="website" validate={validateWebsite} />
            <NullableTextInput source="email" validate={validateEmail}/>
            <NullableTextInput source="telephone" validate={validateTelephone}/>
            <BooleanInput source="approved" />
        </SimpleForm>
    </Edit>
);


export const InfrastructureCreate = props => (
    <Create {...props}>
        <SimpleForm>
            <TextInput source="name" validate={validateName}/>
            <NumberInput source="capacity" validate={validateCapacity}/>
            <BooleanInput source="operational" validate={required("Mandatory input.")}/>
            <BooleanInput source="public" validate={required("Mandatory input.")}/>
            <NumberInput source="operational_from_year" validate={validateOperationalFrom} />
            <NumberInput source="latitude" validate={validateCoordinate}/>
            <NumberInput source="longitude" validate={validateCoordinate}/>
            <SelectInput source="type" choices={toChoices(types)} validate={validateType}/>
            <SubtypeInput source="subtype" />
            <NullableTextInput source="website" validate={validateWebsite} />
            <NullableTextInput source="email" validate={validateEmail}/>
            <NullableTextInput source="telephone" validate={validateTelephone}/>
        </SimpleForm>
    </Create>
);