
import React, { Component, useState, useEffect } from 'react';
import { AppRegistry, Text, View, StyleSheet, TouchableHighlight, TextInput, Dimensions, Image, Linking, Alert, FlatList, ScrollView } from 'react-native';

import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';



let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;

export default class App extends Component {

    state = {
        onLoadPage: 'block',
        postPage: 'none',
        feedPage: 'none',
        resourcesPage: 'none',
        signInPage: 'none',
        signUpPage: 'none',
        email: '',
        password: '',
        image: '',
        author: '',
        datePublished: '',
        siteLink: '',
        posts: []

    };

    constructor(props){
        super(props);
        this.subscriber = firestore().collection("posts").onSnapshot( 
            docs => {
                let posts = []
                docs.forEach(doc => {
                    posts.push(doc.data())
                }) 
                this.setState({posts})
                console.log(posts)

            });
    }

    addPosts = async () => {
        let Author = this.state.author
        let DatePublished = this.state.datePublished
        let link = this.state.siteLink
        let ImageURL = this.state.image
        firestore().collection('posts').add({
            Author,
            DatePublished,
            link,
            ImageURL
        })
        Alert.alert("Posted!")
    }
    
    signInPageFunc = () => {
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'none',
            resourcesPage: 'none',
            signInPage: 'block',
            signUpPage: 'none'
        });
    }

    signUpPageFunc = () => {
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'none',
            resourcesPage: 'none',
            signInPage: 'none',
            signUpPage: 'block'
        });
    }
    
    signInFunc = () => {
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'block',
            resourcesPage: 'none',
            signInPage: 'none',
            signUpPage: 'none'
        });
    }
    
     
    
    feedFunc = () => {
        this.addPost
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'block',
            resourcesPage: 'none',
            signInPage: 'none',
            signUpPage: 'none',
        });
    }
    
    
    postFunc = () => {
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'block',
            feedPage: 'none',
            resourcesPage: 'none',
            signInPage: 'none',
            signUpPage: 'none'
        });
    }
    
    resourcesFunc = () => {
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'none',
            resourcesPage: 'block',
            signInPage: 'none',
            signUpPage: 'none'
        });
    }

    _handleTextChangeOne = email => {
        this.setState({email});
    };
    
    _handleTextChangeTwo = password => {
        this.setState({password});
    };

    _handleTextChangeThree = image => {
        this.setState({image});
    };

    _handleTextChangeFour = author => {
        this.setState({author});
    };

    _handleTextChangeFive = datePublished => {
        this.setState({datePublished});
    };

    _handleTextChangeSix = siteLink => {
        this.setState({siteLink});
    };

    signUpTestFn = () => {
        auth().createUserWithEmailAndPassword(this.state.email, this.state.password).then(()=>{
        Alert.alert("User Created, Please Login")
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'none',
            resourcesPage: 'none',
            signInPage: 'block',
            signUpPage: 'none'
        });
        }).catch((err)=>{
          console.error(err.nativeErrorMessage);
          Alert.alert(err.nativeErrorMessage)
        })
      }; 

      loginWithEmailAndPass = () => {
        auth().signInWithEmailAndPassword(this.state.email, this.state.password).then((res)=>{
        this.setState({ 
            onLoadPage: 'none',
            postPage: 'none',
            feedPage: 'block',
            resourcesPage: 'none',
            signInPage: 'none',
            signUpPage: 'none'
        });
        }).catch((err)=>{
          console.error(err.nativeErrorMessage);
          Alert.alert(err.nativeErrorMessage)
        })
      };

      

      
    render() {
        return (
            <View style={styles.container}>
                <View style={{display: this.state.onLoadPage}}>
                    <View style={styles.onLoadPage}>
                        <Text style={styles.welcome}>
                            Welcome to Verity
                        </Text>
                        <Text style={styles.onLoadTitle}>
                            Things to remember before you scroll:
                        </Text>
                        
                        <View style={styles.row}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/196d8765e8368908ab4b2695925c197f' }}
                                style={{ height: deviceHeight/20, width: deviceHeight/20}}
                            />
                            <Text style={styles.tips}>
                                Do further research on the info you read.
                            </Text>
                        </View>
                        
                        <View style={styles.row}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/196d8765e8368908ab4b2695925c197f' }}
                                style={{ height: deviceHeight/20, width: deviceHeight/20}}
                            />
                            <Text style={styles.tips}>
                                Every user must employ media literacy skills to stop the spread of misinformation.
                            </Text>
                        </View>
                        
                        <View style={styles.signInContainer}>
                            <TouchableHighlight
                                onPress={this.signInPageFunc}
                                style= {styles.signInButton}
                            >
                                <Text style={styles.signIn}>Log In</Text>
                            </TouchableHighlight>
                            
                            <TouchableHighlight
                                onPress={this.signUpPageFunc}
                                style= {styles.signUpButton}
                            >
                                <Text style={styles.signUp}>Sign Up</Text>
                            </TouchableHighlight>
                        </View>
                    </View>
                </View>






                
                <View style={{display: this.state.signInPage}}>
                    <View style={styles.signInPage}>
                        <Text style={styles.signInTitle}> Log In</Text>
                        <View style={styles.mainContainer}>
                            <View style={styles.boxContainer}>
                                <Text style={styles.textInputCaption}>Email:</Text>
                                <TextInput
                                    value={this.state.email}
                                    onChangeText={this._handleTextChangeOne}
                                    style={styles.textInput}
                                />
                            </View>
                            <View style={styles.boxContainer}>
                                <Text style={styles.textInputCaption}>Password:</Text>
                                <TextInput
                                    value={this.state.password}
                                    onChangeText={this._handleTextChangeTwo}
                                    style={styles.textInput}
                                    secureTextEntry
                                />
                            </View>
                        
                            <View style={styles.logInButtonContainer}>
                                <TouchableHighlight
                                    onPress={this.loginWithEmailAndPass}
                                    style={styles.signInButton}
                                >
                                    <Text style={styles.signIn}>Log In</Text>
                                </TouchableHighlight>

                                <TouchableHighlight
                                    onPress={this.signUpPageFunc}
                                    style= {styles.signUpButton}
                                >
                                    <Text style={styles.signUp}>Sign Up</Text>
                                </TouchableHighlight>
                            </View>
                        </View>
                    </View>
                </View>








                
                <View style={{display: this.state.signUpPage}}>
                    <View style={styles.signUpPage}>
                        <Text style={styles.signInTitle}>Sign Up</Text>
                        <View style={styles.mainContainer}>
                            <View style={styles.boxContainer}>
                                <Text style={styles.textInputCaptionTwo}>Email:</Text>
                                <TextInput
                                    value={this.state.email}
                                    onChangeText={this._handleTextChangeOne}
                                    style={styles.textInput}
                                    
                                />
                            </View>
                            <View style={styles.boxContainer}>
                                <Text style={styles.textInputCaptionTwo}>Password:</Text>
                                <TextInput
                                    value={this.state.password}
                                    onChangeText={this._handleTextChangeTwo}
                                    style={styles.textInput}
                                    secureTextEntry
                                />
                            </View>
                        
                            <View style={styles.logInButtonContainer}>
                                <TouchableHighlight
                                    onPress={this.signUpTestFn}
                                    style={styles.signUpButton}
                                >
                                    <Text style={styles.signUp}>Sign Up</Text>
                                </TouchableHighlight>

                                <TouchableHighlight
                                onPress={this.signInPageFunc}
                                style= {styles.signInButton}
                                >
                                <Text style={styles.signIn}>Log In</Text>
                                </TouchableHighlight>
                            </View>
                        </View>
                    </View>
                </View>












                
                <View style={{display: this.state.feedPage}}>
                    <View style={styles.titleView}>
                    <Text style={styles.feedTitle}>Verity Feed</Text>
                    </View>
                            <ScrollView style={styles.scrollContainerTwo}>{this.state.posts.map((post, index) => 
                             <View style={styles.postView}>
                             <Image
                                 source={{ uri: post.ImageURL }}
                                 style={{width: deviceWidth, height: deviceWidth}}
                             />
                             <Text style={styles.postCaption}>Author: {post.Author}</Text>
                             <Text style={styles.postCaption}>Date Published: {post.DatePublished}</Text>
                             <TouchableHighlight
                                 onPress={() => Linking.openURL(post.link)}
                               >
                                 <Text style={styles.postCaption}>Link to Source: {post.link}</Text>
                             </TouchableHighlight>
                             </View>  )}
                             </ScrollView>
                    <View style={styles.navBar}>
                    
                        
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/f0ef9344207930617fbf8c9f54acdc8e' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Feed
                                </Text>
                            </View>
                        
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        
                        <TouchableHighlight
                            onPress={this.postFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/f5bfbf692c8d469eb18b27af5bdb9226' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Post
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        
                        <TouchableHighlight
                            onPress={this.resourcesFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/5cee40e32639ec4287c0354a37ac4a1d' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Resources
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                    </View>
                </View>

                



                <View style={{display: this.state.postPage}}>
                    <ScrollView style={styles.scrollContainer}>
                    
                    <Text style={styles.bulkContainerTitleTwo}>Questions to Ask Yourself Before You Post:</Text>
                    <View style={styles.rowThree}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/196d8765e8368908ab4b2695925c197f' }}
                                style={{ height: deviceHeight/20, width: deviceHeight/20}}
                            />
                            <Text style={styles.tipsTwo}>
                                Is this information accurate?
                            </Text>
                        </View>
                        
                        <View style={styles.rowThree}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/196d8765e8368908ab4b2695925c197f' }}
                                style={{ height: deviceHeight/20, width: deviceHeight/20}}
                            />
                            <Text style={styles.tipsTwo}>
                                Is this information relevant and newsworthy?
                            </Text>
                        </View>
                        
                        <Text style={styles.postText}>Image URL</Text>
                        
                        <TextInput
                                    value={this.state.image}
                                    onChangeText={this._handleTextChangeThree}
                                    style={styles.textInputTwo}
                                    
                        />
                        

                        <Text style={styles.postText}>Author of Text</Text>
                        <TextInput
                                    value={this.state.author}
                                    onChangeText={this._handleTextChangeFour}
                                    style={styles.textInputTwo}
                                    
                                />

                        <Text style={styles.postText}>Date of Publication</Text>
                        <TextInput
                                    value={this.state.datePublished}
                                    onChangeText={this._handleTextChangeFive}
                                    style={styles.textInputTwo}
                                    
                        />

                        <Text style={styles.postText}>Link to Source</Text>
                        <TextInput
                                    value={this.state.siteLink}
                                    onChangeText={this._handleTextChangeSix}
                                    style={styles.textInputTwo}
                                    
                        />
                        <View style={{alignItems: 'center'}}>
                        <TouchableHighlight
                            onPress={this.addPosts}
                            style={styles.postButton}
                        >
                            <Text style={styles.signUp}>Post</Text> 
                        </TouchableHighlight>
                        </View>
                    
                    </ScrollView> 
                    <View style={styles.navBar}>
                    
                    
                        <TouchableHighlight
                            onPress={this.feedFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/f0ef9344207930617fbf8c9f54acdc8e' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Feed
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        

                        <View style={styles.navBarIconContainer}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/f5bfbf692c8d469eb18b27af5bdb9226' }}
                                style={styles.navBarIcon}
                            />
                            <Text style={styles.navBarText}>
                                Post
                            </Text>
                        </View>
                       
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        
                        <TouchableHighlight
                            onPress={this.resourcesFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/5cee40e32639ec4287c0354a37ac4a1d' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Resources
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                    </View>
                </View>
                












                <View style={{display: this.state.resourcesPage}}>
                  <ScrollView style={styles.scrollContainer}> 
                    
                    <Text style={styles.bulkContainerTitle}>Resources</Text>
                    <Text style={styles.bulkContainerText}>Below are some links to sources that can help you improve your media literacy skills:</Text>
                    <View style={styles.rowTwo}> 
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{ height: deviceHeight/20, width: deviceHeight/20}}
                        />
                          <TouchableHighlight
                            onPress={() => Linking.openURL('https://credibilitycoalition.org/')}
                          >
                          <Text style={styles.resourceLink}>
                            Credibility Coalition
                          </Text>
                        </TouchableHighlight>
                    </View>

                    <View style={styles.rowTwo}> 
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{ height: deviceHeight/20, width: deviceHeight/20}}
                        />
                          <TouchableHighlight
                            onPress={() => Linking.openURL('https://www.medialit.org/')}
                          >
                          <Text style={styles.resourceLink}>
                            Center for Media Literacy
                          </Text>
                        </TouchableHighlight>
                    </View>

                    <View style={styles.rowTwo}> 
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{ height: deviceHeight/20, width: deviceHeight/20}}
                        />
                          <TouchableHighlight
                            onPress={() => Linking.openURL('https://libguides.library.arizona.edu/newsliteracy')}
                          >
                          <Text style={styles.resourceLink}>
                            The University of Arizona News Literacy: Resources for Evaluating News Sources: Home
                          </Text>
                        </TouchableHighlight>
                    </View>

                    <View style={styles.rowTwo}> 
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{ height: deviceHeight/20, width: deviceHeight/20}}
                        />
                          <TouchableHighlight
                            onPress={() => Linking.openURL('https://www.snopes.com/')}
                          >
                          <Text style={styles.resourceLink}>
                            Snopes.com
                          </Text>
                        </TouchableHighlight>
                    </View>

                    <View style={styles.rowTwo}> 
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{ height: deviceHeight/20, width: deviceHeight/20}}
                        />
                          <TouchableHighlight
                            onPress={() => Linking.openURL('https://medialiteracynow.org/')}
                          >
                          <Text style={styles.resourceLink}>
                            Media Literacy Now
                          </Text>
                        </TouchableHighlight>
                    </View>
                    <Text style={styles.bulkContainerText}>*Remember just because these resources come from Verity does not mean users shouldn't use media literacy skills to evaluate the information presented in these resources.</Text>
                  </ScrollView> 
                    <View style={styles.navBar}>
                    
                    
                        <TouchableHighlight
                            onPress={this.feedFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/f0ef9344207930617fbf8c9f54acdc8e' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Feed
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        
                        <TouchableHighlight
                            onPress={this.postFunc}
                        >
                            <View style={styles.navBarIconContainer}>
                                <Image
                                    source={{ uri: 'https://codehs.com/uploads/f5bfbf692c8d469eb18b27af5bdb9226' }}
                                    style={styles.navBarIcon}
                                />
                                <Text style={styles.navBarText}>
                                    Post
                                </Text>
                            </View>
                        </TouchableHighlight>
                        
                        <Image
                            source={{ uri: 'https://codehs.com/uploads/f0fc4caed1080a5efe7e1be9365e108f' }}
                            style={{height: deviceHeight/31, width: deviceHeight/31}}
                        />
                        
                        
                        <View style={styles.navBarIconContainer}>
                            <Image
                                source={{ uri: 'https://codehs.com/uploads/5cee40e32639ec4287c0354a37ac4a1d' }}
                                style={styles.navBarIcon}
                            />
                            <Text style={styles.navBarText}>
                                Resources
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        );
    }
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    onLoadPage: {
      backgroundColor: '#eec643',
      borderWidth: deviceHeight/40,
      borderColor: '#eef0f2',
      padding: deviceHeight/80,
      height: deviceHeight,
      width: deviceWidth
        
    },
    
    welcome: {
        textDecorationLine: 'underline',
        color: '#011638',
        margin: deviceHeight/90,
        fontSize: deviceHeight/16,
        fontFamily: 'Futura-CondensedExtraBold',
    },
    
    onLoadTitle: {
      fontFamily: 'Futura-CondensedExtraBold',
      color: '#eef0f2',
      fontSize: deviceHeight/22,
      textAlign: 'center',
      margin: deviceHeight/80,
    },
    
    tips: {
        color: '#0d21a1',
        fontSize: deviceHeight/28,
        fontFamily: 'Futura'
    },

    tipsTwo: {
        color: '#EEC643',
        fontSize: deviceHeight/28,
        fontFamily: 'Futura'
    },
    
    signInContainer: {
        alignItems: 'center',
       
    },
    
    signInButton: {
        backgroundColor: '#0d21a1',
        width: deviceWidth/2,
        padding: deviceWidth/25,
        textAlign: 'center',
        marginTop: deviceHeight/70
    },
    
    signUpButton: {
        backgroundColor: '#eef0f2',
        width: deviceWidth/2,
        padding: deviceWidth/25,
        textAlign: 'center',
        marginTop: deviceHeight/70
    },
    
    signIn: {
      fontSize: deviceHeight/25,
      fontFamily: 'Futura',
      color: '#eef0f2',
      textAlign: 'center'
    },
    
    signUp: {
        fontSize: deviceHeight/25,
        fontFamily: 'Futura',
        color: '#0d21a1',
        textAlign: 'center'
    },
    
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        margin: deviceHeight/80,
    },

    rowTwo: {
      flexDirection: 'row',
      margin: deviceHeight/80,
    },

    rowThree: {
        flexDirection: 'row',
        margin: deviceHeight/100,
    },

    signInPage: {
        backgroundColor: '#eec643',
        borderWidth: deviceHeight/40,
        borderColor: '#eef0f2',
        padding: deviceHeight/80,
        height: deviceHeight,
        width: deviceWidth
    },
    
    textInput: {
        backgroundColor: '#eef0f2',
        borderWidth: deviceHeight/150,
        borderColor: '#141414',
        width: (3*deviceWidth)/4, 
        height: deviceHeight/12, 
        padding: deviceWidth/65
    },

    textInputTwo: {
        backgroundColor: '#eef0f2',
        borderWidth: deviceHeight/150,
        borderColor: '#EEC643',
        width: (3*deviceWidth)/4, 
        height: deviceHeight/12, 
        padding: deviceWidth/65
    },
    
    signInTitle: {
       color: '#011638',
       fontSize: deviceHeight/16,
       fontFamily: 'Futura',
       textAlign: 'center'
       
    },
    
    textInputCaption: {
        fontFamily: 'Futura',
        color: '#eef0f2',
        fontSize: deviceHeight/28,
        marginBottom: deviceHeight/90
        
    },
    
    boxContainer: {
        marginTop: deviceWidth/60
    },
    
    mainContainer: {
        margin: deviceWidth/30
    },
    
    logInButtonContainer: {
        marginLeft: deviceWidth/4
    },
    
    signUpPage: {
        backgroundColor: '#eec643',
        borderWidth: deviceHeight/40,
        borderColor: '#eef0f2',
        padding: deviceHeight/80,
        height: deviceHeight,
        width: deviceWidth
    },
    
    textInputCaptionTwo: {
        fontFamily: 'Futura',
        color: '#0d21a1',
        fontSize: deviceHeight/28,
        marginBottom: deviceHeight/90
        
    },
    
    bulkContainer: {
      height: (7*deviceHeight)/8,
       backgroundColor: '#011638',
       color: '#eef0f2',
       width: deviceWidth,
       padding: deviceWidth/10,
       
    },

    scrollContainer: {
       backgroundColor: '#011638',
       width: deviceWidth,
       paddingLeft: deviceWidth/10,
       paddingRight: deviceWidth/10,
    
       
    },

    scrollContainerTwo: {
        backgroundColor: '#011638',
        width: deviceWidth,

     },

    bulkContainerTitle: {
      color: '#EEC643',
      fontFamily: 'Futura',
      fontSize: deviceHeight/10,
      textDecorationLine: 'underline',
      textAlign: 'center',
      marginTop: deviceWidth/50

    },

    bulkContainerTitleTwo: {
        color: '#eef0f2',
        fontFamily: 'Futura',
        fontSize: deviceHeight/28,
        textDecorationLine: 'underline',
        textAlign: 'center',
        marginTop: deviceHeight/30
  
      },

    bulkContainerText: {
      color: '#eef0f2',
      fontFamily: 'Futura',
      fontSize: deviceWidth/20,
      textAlign: 'center',
      marginBottom: deviceWidth/60


    },
    
    navBar: {
        height: deviceHeight/8,
        backgroundColor: '#eef0f2',
        width: deviceWidth,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    
    navBarIcon: {
        height: (3*deviceHeight)/32,
        width: (3*deviceHeight)/32
    },
    
    navBarIconContainer: {
        color: '#0d21a1',
        textAlign: 'center',
        alignItems: 'center',
        fontSize: (3*deviceHeight)/32
    },

    navBarText: {
      fontFamily: 'Futura',
      color: '#0d21a1'
    },

    resourceLink: {
      color: '#0d21a1',
      fontFamily: 'Futura',
      fontSize: deviceHeight/30,
      textDecorationLine: 'underline',
      

    },

    postText: {
        color: '#eef0f2',
        fontFamily: 'Futura',
        fontSize: deviceHeight/28,
        marginBottom: deviceHeight/90
      },
    
      postButton: {
        backgroundColor: '#eef0f2',
        width: deviceWidth/2,
        padding: deviceWidth/25,
        textAlign: 'center',
        marginTop: deviceHeight/70,
        marginBottom: deviceWidth/60
    },

    titleView: {
        backgroundColor: '#eef0f2',

    },

    feedTitle: {
        color: '#EEC643',
        fontFamily: 'Futura',
        fontSize: deviceHeight/10,
        textDecorationLine: 'underline',
        textAlign: 'center',
        marginTop: deviceWidth/50
    },

    postCaption: {
        color: '#0D21A1',
        fontSize: deviceHeight/30,
        fontFamily: 'Futura',

    },

    postView: {
        backgroundColor: '#eef0f2',
        marginTop: deviceHeight/30,
        marginBottom: deviceHeight/30,
        padding: deviceWidth/80
    }
});

