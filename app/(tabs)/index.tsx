import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
	const [number, setNumber] = useState<number>(0);

	return (
		<View style={styles.container}>
			<Text style={styles.text}>Hola mundo!</Text>

			<View style={styles.counterContainer}>
				<TouchableOpacity
					style={styles.button}
					onPress={() => setNumber(number + 1)}
				>
					<Text style={styles.buttonText}>+1</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.button}
					onPress={() => setNumber(0)}
				>
					<Text style={styles.buttonText}>Reset</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={[styles.button, number === 0 && { opacity: 0.5 }]}
					onPress={() => setNumber(number - 1)}
					disabled={number === 0}
				>
					<Text style={styles.buttonText}>-1</Text>
				</TouchableOpacity>
			</View>

			<Text style={styles.counterNumber}>{number}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: 'black',
	},
	text: {
		color: 'red',
		fontSize: 20,
		fontWeight: 'bold',
	},
	button: {
		marginTop: 20,
		backgroundColor: 'blue',
		paddingVertical: 10,
		paddingHorizontal: 20,
		borderRadius: 8,
	},
	buttonText: {
		color: 'white',
		fontSize: 16,
		fontWeight: 'bold',
	},
	counterContainer: {
		gap: 10,
		flexDirection: 'row',
	},
	counterNumber: {
		marginTop: 20,
		color: 'white',
		fontSize: 40,
		fontWeight: 'bold',
	},
});
