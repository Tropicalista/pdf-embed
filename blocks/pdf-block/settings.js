import { fields } from '../../routes/home/constants.tsx';
import { SwitchControl, SelectControl, Stack } from '@wordpress/ui';
import { Fragment } from 'react';

export const Settings = ( { attributes, setAttributes } ) => {
	const { config } = attributes;
	const data = config || pdfEmbed;

	const handleChange = ( edits ) => {
		setAttributes( {
			config: {
				...config,
				...edits,
			},
		} );
	};

	const settingsFields = fields.filter(
		( field ) => field.type !== 'password'
	);

	return (
		<Stack gap="md" direction="column">
			{ settingsFields.map( ( field ) => (
				<Fragment key={ field.id }>
					{ field.type === 'boolean' && (
						<SwitchControl
							name={ field.id }
							label={ field.label }
							description={ field.description }
							checked={ Boolean( data?.[ field.id ] ) }
							onCheckedChange={ ( checked ) =>
								handleChange( { [ field.id ]: checked } )
							}
						/>
					) }
					{ field.elements && (
						<SelectControl
							label={ field.label }
							description={
								field.elements?.find(
									( item ) =>
										item.value === data?.[ field.id ]
								).description ?? null
							}
							onValueChange={ ( item ) =>
								handleChange( { [ field.id ]: item.value } )
							}
							items={ field.elements }
							value={ data?.[ field.id ] }
						/>
					) }
				</Fragment>
			) ) }
		</Stack>
	);
};
