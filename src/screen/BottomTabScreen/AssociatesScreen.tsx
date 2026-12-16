import React, {useState} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
} from 'react-native';

import {
  Search,
  SlidersHorizontal,
} from 'lucide-react-native';

import {StyleSheet} from 'react-native-unistyles';

import AppHeader from '../../components/common/AppHeader';
import AssociateCard from '../../components/cards/AssociateCard';

import AssociateProfileModal from '../../components/modals/AssociateProfileModal';

import {
  moderateScale,
  fontSize,
  spacing,
} from '../../hooks/responsive';

const associates = [
  {
    id: '1',
    name: 'Dr. Rajesh Sharma',
    designation: 'President',
    location: 'Jaipur, Rajasthan',
    phone: '+91 98765 43210',
    email: 'rajesh@example.com',
    imageSource: null,
    about:
      'A dedicated community member and successful businessman, actively contributing to social and cultural initiatives of the community.',
  },

  {
    id: '2',
    name: 'Aditya Sharma',
    designation: 'Vice President',
    location: 'Jaipur, Rajasthan',
    phone: '+91 98765 43211',
    email: 'aditya@example.com',
    about:
      'Actively working towards community development and social initiatives.',
  },

  {
    id: '3',
    name: 'Prof. Mahesh Trivedi',
    designation: 'General Secretary',
    location: 'Ajmer, Rajasthan',
    phone: '+91 98765 43212',
    email: 'mahesh@example.com',
    about:
      'Dedicated to educational and cultural development.',
  },

  {
    id: '4',
    name: 'Amit Vyas',
    designation: 'Treasurer',
    location: 'Jodhpur, Rajasthan',
    phone: '+91 98765 43213',
    email: 'amit@example.com',
    about:
      'Contributing to community management and financial activities.',
  },
];

const AssociatesScreen = ({navigation}) => {
  const [search, setSearch] = useState('');

  // Modal States
  const [profileVisible, setProfileVisible] = useState(false);

  const [selectedAssociate, setSelectedAssociate] = useState(null);

  // Open Profile
  const handleViewProfile = associate => {
    setSelectedAssociate(associate);
    setProfileVisible(true);
  };

  // Close Profile
  const handleCloseProfile = () => {
    setProfileVisible(false);
  };

  // Filter Associates
  const filteredAssociates = associates.filter(item =>
    `${item.name} ${item.designation} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>

      <AppHeader navigation={navigation} />

      {/* Search */}
      <View style={styles.searchContainer}>

        <View style={styles.searchBox}>

          <Search
            size={moderateScale(17)}
            color={styles.searchIcon.color}
          />

          <TextInput
            placeholder="Search by Name, Designation or City"
            placeholderTextColor={styles.placeholder.color}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />

        </View>

        <View style={styles.filterButton}>

          <SlidersHorizontal
            size={moderateScale(18)}
            color={styles.filterIcon.color}
          />

        </View>

      </View>

      {/* Associate List */}
      <FlatList
        data={filteredAssociates}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}

        renderItem={({item}) => (
          <AssociateCard
            name={item.name}
            designation={item.designation}
            location={item.location}
            imageSource={item.imageSource}
            onPress={() => handleViewProfile(item)}
          />
        )}

        ListFooterComponent={
          <Pressable style={styles.viewAllButton}>
            <Text style={styles.viewAllText}>
              View All Associates
            </Text>
          </Pressable>
        }

        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No associates found.
          </Text>
        }
      />

      {/* Reusable Associate Profile Modal */}
      <AssociateProfileModal
        visible={profileVisible}
        associate={selectedAssociate}
        onClose={handleCloseProfile}

        onSendMessage={associate => {
          console.log('Send message:', associate.name);
        }}

        onContact={associate => {
          console.log('Contact member:', associate.phone);
        }}
      />

    </View>
  );
};

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.secondary,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
    gap: spacing(1),
  },

  searchBox: {
    flex: 1,
    height: moderateScale(40),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: spacing(1.5),
    gap: spacing(1),
  },

  searchIcon: {
    color: theme.colors.text,
  },

  placeholder: {
    color: theme.colors.text,
  },

  searchInput: {
    flex: 1,
    fontFamily: theme.typography.fontFamily.regular,
    fontSize: fontSize(11),
    color: theme.colors.text,
    paddingVertical: 0,
  },

  filterButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  filterIcon: {
    color: theme.colors.secondary,
  },

  listContent: {
    paddingHorizontal: spacing(2),
    paddingBottom: spacing(3),
    flexGrow: 1,
  },

  viewAllButton: {
    alignSelf: 'center',
    backgroundColor: theme.colors.primary,
    paddingHorizontal: spacing(2),
    paddingVertical: spacing(1.5),
    marginTop: spacing(2),
  },

  viewAllText: {
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.secondary,
    fontSize: fontSize(13),
  },

  emptyText: {
    fontFamily: theme.typography.fontFamily.regular,
    textAlign: 'center',
    color: theme.colors.text,
    marginTop: spacing(3),
  },
}));

export default AssociatesScreen;















// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   FlatList,
//   Pressable,
// } from 'react-native';

// import {
//   Search,
//   SlidersHorizontal,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import AppHeader from '../../components/common/AppHeader';
// import AssociateCard from '../../components/cards/AssociateCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const associates = [
//   {
//     id: '1',
//     name: 'Dr. Rajesh Sharma',
//     designation: 'President',
//     location: 'Jaipur, Rajasthan',
//   },
//   {
//     id: '2',
//     name: 'Aditya Sharma',
//     designation: 'Vice President',
//     location: 'Jaipur, Rajasthan',
//   },
//   {
//     id: '3',
//     name: 'Prof. Mahesh Trivedi',
//     designation: 'General Secretary',
//     location: 'Ajmer, Rajasthan',
//   },
//   {
//     id: '4',
//     name: 'Amit Vyas',
//     designation: 'Treasurer',
//     location: 'Jodhpur, Rajasthan',
//   },
// ];

// const AssociatesScreen = ({navigation}) => {
//   const [search, setSearch] = useState('');

//   const filteredAssociates = associates.filter(item =>
//     `${item.name} ${item.designation} ${item.location}`
//       .toLowerCase()
//       .includes(search.toLowerCase()),
//   );

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <AppHeader navigation={navigation} />

//       {/* Search */}
//       <View style={styles.searchContainer}>

//         <View style={styles.searchBox}>
//           <Search
//             size={moderateScale(17)}
//             color={styles.searchIcon.color}
//           />

//           <TextInput
//             placeholder="Search by Name, Designation or City"
//             placeholderTextColor={styles.placeholder.color}
//             value={search}
//             onChangeText={setSearch}
//             style={styles.searchInput}
//           />
//         </View>

//         <View style={styles.filterButton}>
//           <SlidersHorizontal
//             size={moderateScale(18)}
//             color={styles.filterIcon.color}
//           />
//         </View>

//       </View>

//       {/* Associate List */}
//       <FlatList
//         data={filteredAssociates}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         renderItem={({item}) => (
//           <AssociateCard
//             name={item.name}
//             designation={item.designation}
//             location={item.location}
//             imageSource={item.imageSource}
//             onPress={() =>
//               navigation.navigate('AssociateDetails', {
//                 associate: item,
//               })
//             }
//           />
//         )}
//         ListFooterComponent={
//           <Pressable style={styles.viewAllButton}>
//             <Text style={styles.viewAllText}>
//               View All Associates
//             </Text>
//           </Pressable>
//         }
//         ListEmptyComponent={
//           <Text style={styles.emptyText}>
//             No associates found.
//           </Text>
//         }
//       />

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.secondary,
//   },

//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(1.5),
//     gap: spacing(1),
//   },

//   searchBox: {
//     flex: 1,
//     height: moderateScale(40),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.5),
//     gap: spacing(1),
//   },

//   searchIcon: {
//     color: theme.colors.text,
//   },

//   placeholder: {
//     color: theme.colors.text,
//   },

//   searchInput: {
//     flex: 1,
//     fontFamily: theme.typography.fontFamily.regular,
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//     paddingVertical: 0,
//   },

//   filterButton: {
//     width: moderateScale(40),
//     height: moderateScale(40),
//     backgroundColor: theme.colors.primary,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   filterIcon: {
//     color: theme.colors.secondary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(3),
//     flexGrow: 1,
//   },

//   viewAllButton: {
//     alignSelf: 'center',
//     backgroundColor: theme.colors.primary,
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(1.5),
//     marginTop: spacing(2),
//   },

//   viewAllText: {
//     fontFamily: theme.typography.fontFamily.bold,
//     color: theme.colors.secondary,
//     fontSize: fontSize(13),
//   },

//   emptyText: {
//     fontFamily: theme.typography.fontFamily.regular,
//     textAlign: 'center',
//     color: theme.colors.text,
//     marginTop: spacing(3),
//   },
// }));

// export default AssociatesScreen;










// import React, {useState} from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   FlatList,
//   Pressable,
// } from 'react-native';

// import {
//   Search,
//   SlidersHorizontal,
// } from 'lucide-react-native';

// import {StyleSheet} from 'react-native-unistyles';

// import AppHeader from '../../components/common/AppHeader';
// import AssociateCard from '../../components/cards/AssociateCard';

// import {
//   moderateScale,
//   fontSize,
//   spacing,
// } from '../../hooks/responsive';

// const associates = [
//   {
//     id: '1',
//     name: 'Dr. Rajesh Sharma',
//     designation: 'President',
//     location: 'Jaipur, Rajasthan',
//   },
//   {
//     id: '2',
//     name: 'Aditya Sharma',
//     designation: 'Vice President',
//     location: 'Jaipur, Rajasthan',
//   },
//   {
//     id: '3',
//     name: 'Prof. Mahesh Trivedi',
//     designation: 'General Secretary',
//     location: 'Ajmer, Rajasthan',
//   },
//   {
//     id: '4',
//     name: 'Amit Vyas',
//     designation: 'Treasurer',
//     location: 'Jodhpur, Rajasthan',
//   },
// ];

// const AssociatesScreen = ({navigation}) => {
//   const [search, setSearch] = useState('');

//   const filteredAssociates = associates.filter(item =>
//     `${item.name} ${item.designation} ${item.location}`
//       .toLowerCase()
//       .includes(search.toLowerCase()),
//   );

//   return (
//     <View style={styles.container}>

//       {/* Reusable Header */}
//       <AppHeader navigation={navigation} />

//       {/* Search */}
//       <View style={styles.searchContainer}>

//         <View style={styles.searchBox}>
//           <Search
//             size={moderateScale(17)}
//             color={styles.searchIcon.color}
//           />

//           <TextInput
//             placeholder="Search by Name, Designation or City"
//             placeholderTextColor={styles.placeholder.color}
//             value={search}
//             onChangeText={setSearch}
//             style={styles.searchInput}
//           />
//         </View>

//         <View style={styles.filterButton}>
//           <SlidersHorizontal
//             size={moderateScale(18)}
//             color={styles.filterIcon.color}
//           />
//         </View>

//       </View>

//       {/* Associate List */}
//       <FlatList
//         data={filteredAssociates}
//         keyExtractor={item => item.id}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.listContent}
//         renderItem={({item}) => (
//           <AssociateCard
//             name={item.name}
//             designation={item.designation}
//             location={item.location}
//             imageSource={item.imageSource}
//             onPress={() =>
//               navigation.navigate('AssociateDetails', {
//                 associate: item,
//               })
//             }
//           />
//         )}
//         ListFooterComponent={
//           <Pressable style={styles.viewAllButton}>
//             <Text style={styles.viewAllText}>
//               View All Associates
//             </Text>
//           </Pressable>
//         }
//         ListEmptyComponent={
//           <Text style={styles.emptyText}>
//             No associates found.
//           </Text>
//         }
//       />

//     </View>
//   );
// };

// const styles = StyleSheet.create(theme => ({
//   container: {
//     flex: 1,
//     backgroundColor: theme.colors.secondary,
//   },

//   searchContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(1.5),
//     gap: spacing(1),
//   },

//   searchBox: {
//     flex: 1,
//     height: moderateScale(40),
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: theme.colors.card,
//     borderWidth: 1,
//     borderColor: theme.colors.border,
//     paddingHorizontal: spacing(1.5),
//     gap: spacing(1),
//   },

//   searchIcon: {
//     color: theme.colors.text,
//   },

//   placeholder: {
//     color: theme.colors.text,
//   },

//   searchInput: {
//     flex: 1,
//     fontSize: fontSize(11),
//     color: theme.colors.text,
//     paddingVertical: 0,
//   },

//   filterButton: {
//     width: moderateScale(40),
//     height: moderateScale(40),
//     backgroundColor: theme.colors.primary,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   filterIcon: {
//     color: theme.colors.secondary,
//   },

//   listContent: {
//     paddingHorizontal: spacing(2),
//     paddingBottom: spacing(3),
//     flexGrow: 1,
//   },

//   viewAllButton: {
//     alignSelf: 'center',
//     backgroundColor: theme.colors.primary,
//     paddingHorizontal: spacing(2),
//     paddingVertical: spacing(1.5),
//     marginTop: spacing(2),
//   },

//   viewAllText: {
//     color: theme.colors.secondary,
//     fontSize: fontSize(13),
//     fontWeight: '700',
//   },

//   emptyText: {
//     textAlign: 'center',
//     color: theme.colors.text,
//     marginTop: spacing(3),
//   },
// }));

// export default AssociatesScreen;