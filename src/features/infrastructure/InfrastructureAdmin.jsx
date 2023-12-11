import {
  List,
  Edit,
  Create,
  required,
  SelectInput,
  useRecordContext,
  choices,
  SimpleForm,
  Datagrid,
  regex,
  TextField,
  NumberField,
  UrlField,
  BooleanField,
  NumberInput,
  TextInput,
  BooleanInput,
  minValue,
  maxValue,
  minLength,
  maxLength,
  useTranslate,
  EmailField,
} from "react-admin";
import { useWatch } from "react-hook-form";
import { Chip } from "@mui/material";

const types = ["hydrogen", "electricity"];

const subtypes = {
  hydrogen: ["vessel", "liquid", "compressed", ""],
  electricity: ["vessel", "charging", "land current", ""],
};

const toChoices = (items) => items.map((item) => ({ id: item, name: item }));

const SubtypeInput = (props) => {
  const type = useWatch({ name: "type" });
  return (
    <SelectInput
      choices={type ? toChoices(subtypes[type]) : []}
      validate={[
        choices(subtypes[type], "Must choose a subtype."),
        required("Mandatory input."),
      ]}
      {...props}
    />
  );
};

// Fix for null values
// Source: https://github.com/marmelab/react-admin/issues/7782#issuecomment-1163234000
const NullableTextInput = ({
  format = (value) => value,
  parse = (input) => input,
  ...props
}) => (
  <TextInput
    {...props}
    format={(value) => format(value || "")}
    parse={(input) => parse(input === "" ? null : input)}
  />
);

const QuickFilter = ({ label }) => {
  const translate = useTranslate();
  return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />;
};

const postFilters = [
  <QuickFilter
    source="not_approved"
    label="Not Approved"
    defaultValue={true}
  />,
];

export const InfrastructureList = (props) => (
  <List {...props} filters={postFilters}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" />
      <BooleanField source="approved" />
      <NumberField source="capacity" />
      <BooleanField source="operational" />
      <BooleanField source="public" />
      <TextField source="operational_from_year" />
      <NumberField source="latitude" />
      <NumberField source="longitude" />
      <TextField source="type" />
      <TextField source="subtype" />
      <UrlField source="website" />
      <TextField source="created" />
      <TextField source="updated" />
      <TextField source="contact_name" />
      <EmailField source="contact_email" />
      <BooleanField source="gdpr_accept" />
    </Datagrid>
  </List>
);

const InfrastructureName = () => {
  const record = useRecordContext();
  return <span>Infrastructure: {record ? `"${record.name}"` : ""}</span>;
};

const validateName = [
  minLength(3, "Must be at least 3 characters."),
  maxLength(255, "Must not exceed 255 characters."),
  required("Mandatory input."),
];
const validateCoordinate = [
  minValue(-90, "Must be a value between -90.0 and 90.0"),
  maxValue(90, "Must be a value between -90.0 and 90.0"),
  required("Mandatory input."),
];
const validateCapacity = [
  minValue(1, "Must be a value between 100 and 10,0000"),
  required("Mandatory input."),
];
const validateOperationalFrom = [
  minValue(1900, "Must be a value between 1900 to 2100"),
  maxValue(2100, "Must be a value between 1900 to 2100"),
  required("Mandatory input."),
];
const validateType = [
  choices(types, "Must choose a type."),
  required("Mandatory input."),
];
const validateWebsite = regex(
  /[-a-zA-Z0-9@:%._+~#=]{1,256}.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)/,
  "Must be a valid URL"
);

export const InfrastructureEdit = () => (
  <Edit title={<InfrastructureName />}>
    <SimpleForm>
      <TextInput disabled source="name" validate={validateName} />
      <NumberInput source="capacity" validate={validateCapacity} />
      <BooleanInput
        source="operational"
        validate={required("Mandatory input.")}
      />
      <BooleanInput source="public" validate={required("Mandatory input.")} />
      <NumberInput
        source="operational_from_year"
        validate={validateOperationalFrom}
      />
      <NumberInput source="latitude" validate={validateCoordinate} />
      <NumberInput source="longitude" validate={validateCoordinate} />
      <SelectInput
        source="type"
        choices={toChoices(types)}
        validate={validateType}
      />
      <SubtypeInput source="subtype" />
      <NullableTextInput source="website" validate={validateWebsite} />

      <BooleanInput source="approved" />
    </SimpleForm>
  </Edit>
);

export const InfrastructureCreate = (props) => (
  <Create {...props}>
    <SimpleForm>
      <TextInput source="name" validate={validateName} />
      <NumberInput source="capacity" validate={validateCapacity} />
      <BooleanInput
        source="operational"
        validate={required("Mandatory input.")}
      />
      <BooleanInput source="public" validate={required("Mandatory input.")} />
      <NumberInput
        source="operational_from_year"
        validate={validateOperationalFrom}
      />
      <NumberInput source="latitude" validate={validateCoordinate} />
      <NumberInput source="longitude" validate={validateCoordinate} />
      <SelectInput
        source="type"
        choices={toChoices(types)}
        validate={validateType}
      />
      <SubtypeInput source="subtype" />
      <NullableTextInput source="website" validate={validateWebsite} />
    </SimpleForm>
  </Create>
);
