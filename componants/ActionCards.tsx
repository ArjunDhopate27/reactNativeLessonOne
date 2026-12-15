import { View, Text, ScrollView, Image } from 'react-native'
import React from 'react';
import { StyleSheet } from 'react-native'



const contacts =
[
  {
    "id": 1,
    "name": "Rahul Sharma",
    "img": "https://i.pravatar.cc/150?img=11",
    "add": "Pune, Maharashtra",
    "age": 24,
    "profession": "Software Engineer"
  },
  {
    "id": 2,
    "name": "Priya Patil",
    "img": "https://i.pravatar.cc/150?img=5",
    "add": "Mumbai, Maharashtra",
    "age": 25,
    "profession": "UI/UX Designer"
  },
  {
    "id": 3,
    "name": "Amit Deshmukh",
    "img": "https://i.pravatar.cc/150?img=12",
    "add": "Nashik, Maharashtra",
    "age": 28,
    "profession": "Data Analyst"
  },
  {
    "id": 4,
    "name": "Sneha Joshi",
    "img": "https://i.pravatar.cc/150?img=9",
    "add": "Nagpur, Maharashtra",
    "age": 26,
    "profession": "Doctor"
  },
  {
    "id": 5,
    "name": "Rohit Jadhav",
    "img": "https://i.pravatar.cc/150?img=13",
    "add": "Satara, Maharashtra",
    "age": 23,
    "profession": "Web Developer"
  },
  {
    "id": 6,
    "name": "Neha Kulkarni",
    "img": "https://i.pravatar.cc/150?img=16",
    "add": "Kolhapur, Maharashtra",
    "age": 27,
    "profession": "Teacher"
  },
  {
    "id": 7,
    "name": "Vishal Pawar",
    "img": "https://i.pravatar.cc/150?img=14",
    "add": "Solapur, Maharashtra",
    "age": 29,
    "profession": "Civil Engineer"
  },
  {
    "id": 8,
    "name": "Pooja Shinde",
    "img": "https://i.pravatar.cc/150?img=25",
    "add": "Thane, Maharashtra",
    "age": 24,
    "profession": "Graphic Designer"
  },
  {
    "id": 9,
    "name": "Akash More",
    "img": "https://i.pravatar.cc/150?img=15",
    "add": "Sangli, Maharashtra",
    "age": 30,
    "profession": "Business Analyst"
  },
  {
    "id": 10,
    "name": "Anjali Gaikwad",
    "img": "https://i.pravatar.cc/150?img=32",
    "add": "Pimpri-Chinchwad, Maharashtra",
    "age": 22,
    "profession": "React Native Developer"
  }
]



// Yaha apna contacts array rakhna

const ActionCards = () => {
    return (
        <View style={styles.mainContainer}>

            <Text style={styles.headingText}>
                Contact List
            </Text>

            <Text style={styles.subHeading}>
                {contacts.length} Contacts Available
            </Text>

            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
            >
                {contacts.map(({ id, name, img, add, age, profession }) => (
                    <View key={id} style={styles.card}>

                        <View style={styles.cardTop}>

                            <Image
                                source={{ uri: img }}
                                style={styles.image}
                            />

                            <View style={styles.details}>

                                <Text style={styles.names}>
                                    {name}
                                </Text>

                                <Text style={styles.profession}>
                                    {profession}
                                </Text>

                                <Text style={styles.address}>
                                    📍 {add}
                                </Text>

                            </View>

                        </View>

                        <View style={styles.divider} />

                        <View style={styles.cardBottom}>

                            <Text style={styles.id}>
                                ID: #{id}
                            </Text>

                            <Text style={styles.age}>
                                {age} Years Old
                            </Text>

                        </View>

                    </View>
                ))}
            </ScrollView>

        </View>
    );
};

const styles = StyleSheet.create({

    mainContainer: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        padding: 16,
    },

    headingText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 4,
    },

    subHeading: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 18,
    },

    container: {
        flex: 1,
    },

    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,

        // Android Shadow
        elevation: 4,

        // iOS Shadow
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },

    cardTop: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },

    image: {
        width: 65,
        height: 65,
        borderRadius: 35,
        borderWidth: 2,
        borderColor: '#DBEAFE',
        backgroundColor: '#E2E8F0',
    },

    details: {
        flex: 1,
    },

    names: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#0F172A',
        marginBottom: 4,
    },

    profession: {
        fontSize: 14,
        fontWeight: '500',
        color: '#2563EB',
        marginBottom: 5,
    },

    address: {
        fontSize: 12,
        color: '#64748B',
    },

    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 12,
    },

    cardBottom: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    id: {
        fontSize: 12,
        color: '#64748B',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 6,
    },

    age: {
        fontSize: 13,
        fontWeight: '500',
        color: '#475569',
    },

});

export default ActionCards;